$(function(){
    let time=0;
    let timer;
    function makeDisplay(sec){
        const h=Math.floor(sec/360000);
        const m=Math.floor((sec%360000)/6000);
        const s=Math.floor((sec%6000)/100);
        const cs=sec%100;
        const hh=String(h).padStart(2,"0");
        const mm=String(m).padStart(2,"0");
        const ss=String(s).padStart(2,"0");
        const cc=String(cs).padStart(2,"0");
        return `${hh}:${mm}:${ss}:${cc}`;
    }
    $("#startbtn").on("click",function(){
        $("#startbtn").prop("disabled",true);
        timer=setInterval(function(){
            time++;
            $(".time p").text(makeDisplay(time));
        },10);
    });
    $("#stopbtn").on("click",function(){
        clearInterval(timer);
        $("#startbtn").prop("disabled",false);
    });
    $("#resetbtn").on("click",function(){
        clearInterval(timer);
        time=0;
        $(".time p").text(makeDisplay(time));
        $("#startbtn").prop("disabled",false);
    });
});

