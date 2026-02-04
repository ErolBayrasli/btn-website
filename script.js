$(function(){
    var $para = $('p');
    var $tname = $('#Title');
    var $info= $('.info');
    var $btn1 = $('#hideBtn');
    var $btn2 = $('#showBtn');
    
     $btn1.on('click', function() {$para.hide();});
     $btn2.on('click', function() {$para.show();});
    
});