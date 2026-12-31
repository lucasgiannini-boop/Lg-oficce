import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {chromium} from 'playwright';
import JSZip from 'jszip';
const dist=resolve('dist'),mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=createServer(async(req,res)=>{try{const path=resolve(dist,'.'+(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!path.startsWith(dist+'/'))throw Error();res.setHeader('Content-Type',mime[extname(path)]||'application/octet-stream');res.end(await readFile(path))}catch{res.statusCode=404;res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
try{
  for(const [width,height,touch] of [[1440,900,false],[1024,768,true],[768,1024,true],[390,844,true],[844,390,true]]){
    const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
    await page.goto(url);await page.getByRole('heading',{name:'Mis archivos'}).waitFor();
    await page.getByRole('button',{name:/Planilla/}).click();
    await page.locator('[data-cell="A1"]').click();
    await page.locator('#formula').fill('123');await page.locator('#formula').press('Enter');
    assert.equal(await page.locator('[data-cell="A1"]').textContent(),'123');assert.equal(await page.locator('#cell-id').textContent(),'A2');
    const layout=await page.evaluate(()=>({grid:document.querySelector('.gridwrap').getBoundingClientRect().height,body:document.body.getBoundingClientRect().height,root:window.innerHeight,docWidth:document.documentElement.scrollWidth,width:window.innerWidth,cell:document.querySelector('[data-cell="A1"]').getBoundingClientRect().height}));
    assert.ok(layout.grid>=Math.max(90,height*0.38),'La planilla perdió espacio: '+JSON.stringify({width,height,layout}));
    assert.ok(layout.body<=layout.root+2,'El área desborda el alto: '+JSON.stringify(layout));
    assert.ok(layout.docWidth<=layout.width+2,'La interfaz desborda el ancho: '+JSON.stringify(layout));
    console.log('Interfaz '+width+'×'+height+': planilla '+Math.round(layout.grid)+'px, escritura correcta.');
    await page.close();
  }
  const page=await browser.newPage({viewport:{width:1280,height:800}});await page.goto(url);
  const odt=new JSZip();odt.file('content.xml','<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0"><office:body><office:text><text:h>Título de prueba</text:h><text:p>Contenido ODT</text:p></office:text></office:body></office:document-content>');
  await page.locator('#file').setInputFiles({name:'prueba.odt',mimeType:'application/vnd.oasis.opendocument.text',buffer:await odt.generateAsync({type:'nodebuffer'})});
  await page.locator('#docpage').waitFor();assert.match(await page.locator('#docpage').textContent(),/Título de pruebaContenido ODT/);
  await page.locator('#docpage').fill('Documento modificado');
  const odp=new JSZip();odp.file('content.xml','<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0"><office:body><office:presentation><draw:page><text:p>Diapositiva 1</text:p><text:p>Contenido ODP</text:p></draw:page></office:presentation></office:body></office:document-content>');
  await page.locator('#file').setInputFiles({name:'prueba.odp',mimeType:'application/vnd.oasis.opendocument.presentation',buffer:await odp.generateAsync({type:'nodebuffer'})});
  await page.locator('#slide-title').waitFor();assert.equal(await page.locator('#slide-title').inputValue(),'Diapositiva 1');assert.equal(await page.locator('#slide-body').inputValue(),'Contenido ODP');
  await page.locator('#file').setInputFiles({name:'datos.tsv',mimeType:'text/tab-separated-values',buffer:Buffer.from('Nombre\tHoras\nLucas\t12')});
  await page.locator('[data-cell="A1"]').waitFor();assert.equal(await page.locator('[data-cell="B2"]').textContent(),'12');
  console.log('ODT, ODP y TSV: importación correcta.');
  await page.close();
}finally{await browser.close();await new Promise(r=>server.close(r))}
