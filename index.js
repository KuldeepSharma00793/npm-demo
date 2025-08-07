var _ = require('underscore');

// first it assumes its a Core -module like http of fs or os

//second is assumes its a file or folder but file or folder it 
// must start with ./underscore here we have
//  a file underscore.js in same folder or its a folder
//  is only underscore is mention and assumes it will 
// have a file named as index.js

// Thirdly it assumes its a package under node moudles 
// folder in our case it assumes it is 

var result = _.contains([1, 2, 3], 3);
console.log(result)