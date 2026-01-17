let http = require('http');
let url = require('url');


function start(route, handle) {
    function onRequest(request, response) {
        let pathname = url.parse(request.url).pathname;
        let queryData = url.parse(request.url, true).query;

        route(pathname, handle, response, queryData.productId);
    }

    http.createServer(onRequest).listen(3000);
}



exports.start = start;
