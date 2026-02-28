const fs = require('fs');
const http = require('http');
const url = require('url');
const Mustache = require('mustache')
const slugify = require('slugify')
const renderOverview = require ('./modules/renderOverview')



const port = 8000
const templateOverview= fs.readFileSync(`${__dirname}/templates/index.html`, 'utf-8');
const templateDetails= fs.readFileSync(`${__dirname}/templates/listing.html`, 'utf-8');
const data= fs.readFileSync(`${__dirname}/data.json`, 'utf-8');
const productData = JSON.parse(data);
const slug = productData.map((items)=>slugify(items.title, {lower:true}))

// const renderOverview= Mustache.render(templateOverview, productData )




const server= http.createServer((req, res)=>{

    const {pathname, query} = url.parse(req.url, true)
    console.log(pathname, query)
    console.log(slug)
    //overview page
 if (pathname=== '/' || pathname==='/overview'){
  res.writeHead(200, {
    'content-type':'text/html'
  })
  res.end(renderOverview(productData))
 } else if(pathname ==='/details'){
    const detailsId = query?.id;
const renderDetails= Mustache.render(templateDetails, productData[detailsId])
    
    res.writeHead(200, {
        'content-type': 'text/html'
    })
    res.end(renderDetails)
 }
 else{ 
    res.writeHead(404,{
        "content-type": 'text/html'
    })
    res.end(`<h4>Page Not Found</h4>`)
 }
}) 

server.listen(port)



