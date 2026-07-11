$(window).on('load', function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$(document).ready(function(){
		var vw;
		$(window).resize(function(){
			 vw = $(window).width()/2;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
			$('#b11').animate({top:240, left: vw-350},500);
			$('#b22').animate({top:240, left: vw-250},500);
			$('#b33').animate({top:240, left: vw-150},500);
			$('#b44').animate({top:240, left: vw-50},500);
			$('#b55').animate({top:240, left: vw+50},500);
			$('#b66').animate({top:240, left: vw+150},500);
			$('#b77').animate({top:240, left: vw+250},500);
		});

	function turnOnLights() {
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
	}
	function playMusic(skipAudio) {
		if (!skipAudio) {
			var audio = $('.song')[0];
			audio.play();
		}
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
	}

	function decorateBanner() {
		$('.bannar').addClass('bannar-come');
	}

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}

	function flyBalloons() {
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
	}
	function fadeCakeIn() {
		$('.cake').fadeIn('slow');
	}

	function lightCandle() {
		$('.fuego').fadeIn('slow');
	}

	function showWishMessage() {
		vw = $(window).width()/2;
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22')
		$('#b3').attr('id','b33')
		$('#b4').attr('id','b44')
		$('#b5').attr('id','b55')
		$('#b6').attr('id','b66')
		$('#b7').attr('id','b77')
		$('#b11').animate({top:240, left: vw-350},500);
		$('#b22').animate({top:240, left: vw-250},500);
		$('#b33').animate({top:240, left: vw-150},500);
		$('#b44').animate({top:240, left: vw-50},500);
		$('#b55').animate({top:240, left: vw+50},500);
		$('#b66').animate({top:240, left: vw+150},500);
		$('#b77').animate({top:240, left: vw+250},500);
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$('#polaroid-gallery').fadeIn(3000);
	}

	function showStory() {
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		var i;
		function msgLoop (i) {
			$(".message p:nth-child("+i+")").fadeOut('slow').delay(800).promise().done(function(){
			i=i+1;
			$(".message p:nth-child("+i+")").fadeIn('slow').delay(1000);
			if(i<50){
				msgLoop(i);
			}
		});
		}
		msgLoop(0);
	}

	function endStory() {
		$('#b11,#b22,#b33,#b44,#b55,#b66,#b77').animate({top: -300}, 2000);
		$('.bannar').fadeOut(2000);
		$('.cake').fadeOut(2000);
		$('.message').fadeOut(2000).promise().done(function(){
			$('#envelope-row').fadeIn(1500);
			$('#replay-top').addClass('visible');
		});
	}

	var envelope = $('#envelope');
	var btn_open = $("#open");

	envelope.click(function() {
		openEnvelope();
	});
	btn_open.click(function() {
		openEnvelope();
	});
	$('#replay-top').click(function() {
		location.reload();
	});

	function openEnvelope() {
		envelope.addClass("open").removeClass("close");
		setTimeout(function(){
			$('#letter-modal').addClass('active');
		}, 800);
		setTimeout(function(){
			$('.hearts').fadeOut(1000);
		}, 8000);
	}
	function closeEnvelope() {
		envelope.addClass("close").removeClass("open");
		$('#letter-modal').removeClass('active');
		$('.hearts').hide();
	}

	$('#letter-close').click(function(){
		$('#letter-modal').removeClass('active');
	});
	$('#letter-modal').click(function(e){
		if(e.target === this) {
			$('#letter-modal').removeClass('active');
		}
	});

	function skipToLetter() {
		$('#mulai, #skip-to-letter').off('click');
		$('#start-screen').addClass('fade-out');
		$('.loading').hide();
		$('.container').show();
		$('.bannar, .cake, .message, .polaroid-gallery').hide();
		$('#envelope-row').fadeIn(1000);
	}

	$('#skip-to-letter').click(skipToLetter);

	function startCelebration() {
		$('#mulai, #skip-to-letter').off('click');
		$('#start-screen').addClass('fade-out');
		var audio = $('.song')[0];
		var playPromise = audio.play();
		if (playPromise !== undefined) {
			playPromise.catch(function() {});
		}

		turnOnLights();
		setTimeout(function() { playMusic(true); }, 1500);
		setTimeout(decorateBanner, 5000);
		setTimeout(flyBalloons, 10000);
		setTimeout(fadeCakeIn, 26000);
		setTimeout(lightCandle, 32000);
		setTimeout(showWishMessage, 38000);
		setTimeout(showStory, 44000);
		setTimeout(endStory, 82000);
	}
	$('#mulai').click(startCelebration);
});