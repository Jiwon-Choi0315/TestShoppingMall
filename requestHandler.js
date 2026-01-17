const fs = require('fs');
const main_view = fs.readFileSync('./main.html', 'UTF-8');
const orderlist_view = fs.readFileSync('./orderlist.html', 'UTF-8');

const mariadb = require('./database/connect/mariadb');

const date = new Date().toISOString().slice(0, 10); // "2023-10-27" 형식

function main(response) {
    console.log('main');

    // 쿼리 던지기
    mariadb.query("SELECT * FROM product", function(err, rows) {
        console.log(rows);
    })

    response.writeHead(200, {'Content-Type' : 'text/html'});
    response.write(main_view);
    response.end();
}

function orderlist(response) {
    console.log('orderlist');

    response.writeHead(200, {'Content-Type' : 'text/html'});
    mariadb.query("SELECT * FROM orderlist;", function(err, row) {
        response.write(orderlist_view);

        for (let i of row) {
            response.write(
                "<tr><td>" + i.id + "</td><td>" + i.date + "</td><tr>"
            );
        };

        response.end();
    })
}

function redRacket(response){
    fs.readFile('./img/redRacket.png', function(err, data) {
    response.writeHead(200, {'Content-Type' : 'text/html'});
    response.write(data);
    response.end();
    })
}

function blueRacket(response){
    fs.readFile('./img/blueRacket.png', function(err, data) {
    response.writeHead(200, {'Content-Type' : 'text/html'});
    response.write(data);
    response.end();
    })
}

function blackRacket(response){
    fs.readFile('./img/blackRacket.png', function(err, data) {
    response.writeHead(200, {'Content-Type' : 'text/html'});
    response.write(data);
    response.end();
    })
}

function order(response, productId) {
    response.writeHead(200, {'Content-Type' : 'text/html'});

    mariadb.query("INSERT INTO orderlist VALUES (" + productId + ", '" + date + "');", function(err, rows) {
        console.log(err, rows);
    })
    
    response.write('order');
    response.end();
}


let handle = {};    // key:value 딕셔너리
handle['/'] = main;
handle['/main.html'] = main;
handle['/order'] = order;
handle['/orderlist.html'] = orderlist;

// 이미지 경로
handle['/img/redRacket.png'] = redRacket;
handle['/img/blueRacket.png'] = blueRacket;
handle['/img/blackRacket.png'] = blackRacket;

exports.handle = handle;