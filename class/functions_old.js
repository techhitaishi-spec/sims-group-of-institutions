// JavaScript Document
$(document).ready(function() {
    $(window).scroll(function() {
        if ($(this).scrollTop() > 90) {
            $('.scrollup').fadeIn();
            $('.header').addClass('fix');
        } else {
            $('.scrollup').fadeOut();
            $('.header').removeClass('fix');
        }
    });
    $('.scrollup').click(function() {
        $("html, body").animate({ scrollTop: 0 }, 600);
        return false;
    });

    $("#go_about").click(function() {
        $('#career_form').slideToggle();
        $('html, body').animate({ scrollTop:$("#home_about").offset().top-70}, 500);
    });

    $("#apply_job").click(function() {
        $('#career_form').slideToggle();
        $('html, body').animate({ scrollTop:$("#career_form").offset().top-80}, 500);
    });
    
    if ($(window).width() < 768) {
        $('ul.menu').slideUp();
        $(".micon").click(function() {
            $('ul.menu').slideDown();
        });
        $(".mclose").click(function() {
            $('ul.menu').slideUp();
        });
        $("ul.menu li a").each(function() {
            if ($(this).next().length > 0) {
                $(this).addClass("more");
            }
        });
        $("ul.menu li").click(function() {
            $('ul.menu ul').slideUp();
            $(this).find('ul').slideToggle();
        });
    }

    //new WOW().init();

    $('#home_links li:first').addClass('active');
    $("#home_links li").mouseenter(function(){
        $('#home_links li').removeClass('active');
        $(this).addClass('active');
    });
    $("#home_links li").mouseleave(function(){
        $('#home_links li:first').addClass('active');
        $(this).removeClass('active');
    });

    $('div.service_offer_bx:first').slideDown('500');
    $('.service_offer li:first h3').addClass('open');
    $('.service_offer li h3').click(function () {
        $('div.service_offer_bx').slideUp('500');
        $('.service_offer li h3').removeClass('open'); 
        var text = $(this).next('div.service_offer_bx');
        if (text.is(':hidden')) {
            text.slideDown('500');
            $(this).addClass('open');     
        } else {
            text.slideUp('500');
            $(this).removeClass('open');     
        } 
    });   
	
    $('#datepicker').datepicker({
        format: "yyyy-mm-dd",
        autoclose: true,
		startDate: '0',
		endDate:'+6d',
    }).on('changeDate', function(ev) {
		$game=$('#gameID').val();
		$dt=$('#datepicker').val();
		$.ajax({url:"ajax.php",type: 'POST',data: {'action': 'getSlots','gameID': $game,'dt': $dt},success:function(result){
			$('#gameSlots').html(result);
		}});
	});
});

// Carousel slider
$(function() {
    $("#banner_scroll").carouFredSel({
        responsive: true,
        width: '100%',
        direction: "left",
        scroll: {
                items: 1,                           
                duration:2000,
                timeoutDuration: 2000,                  
                pauseOnHover: true  
        },
        items: {
            visible: {
                min: 1,
                max: 4,
            }                       
        },
        pagination: ".pager",
        align: 'left', //needed when only 1 or 2 items displayed (+ margin right on item)
        infinite  : false,
        auto : true,
        swipe : { onTouch : true, onMouse : true },
        prev : { button : "#left", key : "left"},
        next : { button : "#right", key : "right" }
    });
});


$(document).ready(function() {

    $('.sBtn').click(function() {
        $('.reg_pop').show();
        $('.log_pop_bx,.rec_pop_bx,.cat_pop_bx').hide();
        $('.reg_pop_bx').show();
        $('body').addClass('fixed');
    });
    $('.rBtn').click(function() {
        $('.reg_pop').show();
        $('.log_pop_bx,.reg_pop_bx,.cat_pop_bx').hide();
        $('.rec_pop_bx').show();
        $('body').addClass('fixed');
    });
    $('.lBtn').click(function() {
        $('.reg_pop').show();
        $('.rec_pop_bx,.reg_pop_bx,.cat_pop_bx').hide();
        $('.log_pop_bx').show();
        $('body').addClass('fixed');
    });
    $('.pop_overlay, .close_pop').click(function() {
        $('.reg_pop').hide();
        $('body').removeClass('fixed');
    });

});

function addToCart(type){
	$game=$('#gameID').val();
	$dt=$('#datepicker').val();
	var $slots = document.querySelectorAll('input[name="slots[]"]:checked');
	var aIds = [];
	for(var x = 0, l = $slots.length; x < l;  x++)
	{ aIds.push($slots[x].value); }
	var $slots = aIds.join(',');
	if($game!="" && $dt!="" && $slots!=""){
		$.ajax({url:"ajax.php",type: 'POST',data: {'action': 'addToCart','gameID': $game,'dt': $dt,'slots': $slots},success:function(result){
			
		}});
	}else{
		alert("Please choose Date and Slots");
	}
}