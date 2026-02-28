const Mustache = require("mustache");
const fs = require ('fs');
const path = require('path')
const productData = require('./product')


const templatePath = path.join(__dirname, '..', 'templates', 'index.html')
const templateOverview = fs.readFileSync(
 templatePath,
  "utf-8",
);
console.log("Is array:", Array.isArray(productData))

module.exports = function (data){
    return Mustache.render(templateOverview, data);
} 
