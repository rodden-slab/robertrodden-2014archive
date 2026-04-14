(function($){
  
  'use strict';
  //=================================== Twitter Follow Plugin  ===================================//
   !function(d,s,id){var js,fjs=d.getElementsByTagName(s)[0],p=/^http:/.test(d.location)?'http':'https';if(!d.getElementById(id)){js=d.createElement(s);js.id=id;js.src=p+'://platform.twitter.com/widgets.js';fjs.parentNode.insertBefore(js,fjs);}}(document, 'script', 'twitter-wjs');
  
  //=================================== Facebook Like Plugin  ===================================//
  (function(d, s, id) {
    var js, fjs = d.getElementsByTagName(s)[0];
    if (d.getElementById(id)) return;
    js = d.createElement(s); js.id = id;
    js.src = "//connect.facebook.net/en_US/all.js#xfbml=1&appId=363725507091435";
    fjs.parentNode.insertBefore(js, fjs);
  }(document, 'script', 'facebook-jssdk'));
  
  //=================================== Sticky nav ===================================//
  $("#menu").sticky({topSpacing:0});

  //=================================== Nav Responsive =====================================//
  $('#menu, #menu_no_fixed').tinyNav({
    active: 'selected'
  });    

  //=================================== Nav Scroll One Page===========================//

  $('nav ul li a').click(function(){
        var el = $(this).attr('href');
        var elWrapped = $(el);  
        scrollToDiv(elWrapped,40);
        return false;    
    });

    function scrollToDiv(element,navheight){
    var offset = element.offset();
    var offsetTop = offset.top;
    var totalScroll = offsetTop-navheight;
      $('body,html').animate({
            scrollTop: totalScroll
      }, 500);
    }

  //=================================== Totop  ===================================//
  $().UItoTop({
    scrollSpeed:500,
    easingType:'linear'
  });
  
  //=================================== Education Certificates Carousel  ===================================//   
  $(".education_certificates").owlCarousel({
    autoPlay: 2500, 
    items : 3,
    navigation: true,
    navigationText: true, 
    itemsDesktop : [1199,3],
    itemsDesktopSmall : [979,1],
    itemsMobile : [560,1],
    stopOnHover : true
  });

  //=================================== Testimonials Carousel  ===================================// 
  $(".text_testimonials").owlCarousel({
      autoPlay: 2000, 
      items : 1,
      navigation: true,
      navigationText: true, 
      singleItem: true,
      stopOnHover : true
  });

  //=================================== Blog Carousel  ===================================// 
  $(".blog").owlCarousel({
      autoPlay: 2000, 
      items : 4,
      navigation: true,
      navigationText: true, 
      itemsDesktop : [1199,4],
      itemsDesktopSmall : [979,1],
      itemsMobile : [560,1],
      stopOnHover : true
  });

  //=================================== Testimonials Blog Aside Carousel  ===================================// 
  $(".text_testimonials_blog").owlCarousel({
      autoPlay: 2000, 
      items : 1,
      navigation: true,
      navigationText: true, 
      singleItem: true,
      stopOnHover : true
  });

  //=================================== Subtmit Form Newslleter ===========================//
  $('#newsletterForm').submit(function(event) {  
    event.preventDefault();  
    var url = $(this).attr('action');  
    var datos = $(this).serialize();  
    $.get(url, datos, function(resultado) {  
      $('#result-newsletter').html(resultado);  
    });  
  });  
  
  //=================================== Google Map  ==============================//  
  /*
    Map Settings
    Find the Latitude and Longitude of your address:  
    - http://universimmedia.pagesperso-orange.fr/geo/loc.htm  
    - http://www.findlatitudeandlongitude.com/find-address-from-latitude-and-longitude/
  */
 function initialize() {
  var myLatlng = new google.maps.LatLng(30, -55);
  var mapOptions = {
    zoom: 3,
    center: myLatlng,
	zoomControl: true,
      zoomControlOptions: {
      style: google.maps.ZoomControlStyle.LARGE,
      position: google.maps.ControlPosition.LEFT_TOP
      }, 
	panControl: true,
      panControlOptions: {
      position: google.maps.ControlPosition.LEFT_TOP
      },
	streetViewControl: false,
	scrollwheel: false

  }
  var map = new google.maps.Map(document.getElementById('map'), mapOptions);


// -------------- Albany
    var markerAlbany = new google.maps.Marker({
    position: new google.maps.LatLng(42.6525793, -73.7562317),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=4|FE6256|000000'
    });
    var infowindowAlbany = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Albany</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_03_29.pdf" class="fancybox fancybox.iframe">Concrete Overlays</a> | March 29, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/11_03_09a.pdf" class="fancybox fancybox.iframe">What You Absolutely, Positively Must Know About Permeable Subbases</a> | March 9, 2011</li>'+
				'<li style="list-style-type:circle"><a href="pres/11_03_09b.pdf" class="fancybox fancybox.iframe">Welcome to the Concrete Cloud</a> | March 9, 2011</li>'+
				'<li style="list-style-type:circle"><a href="pres/09_11_17.pdf" class="fancybox fancybox.iframe">Permeable Subbases: National Perspective & Cost Effectiveness</a> | November 17, 2009</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerAlbany, 'click', function() {
    infowindowAlbany.open(map, markerAlbany);
    });
	
// -------------- Albuquerque
    var markerAlbuquerque = new google.maps.Marker({
    position: new google.maps.LatLng(35.110703, -106.60999099999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowAlbuquerque = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Albuquerque</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/10_01_05.pdf" class="fancybox fancybox.iframe">Concrete Pavement for Longevity</a> | January 5, 2010</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerAlbuquerque, 'click', function() {
    infowindowAlbuquerque.open(map, markerAlbuquerque);
    });



// -------------- Appleton
    var markerAppleton = new google.maps.Marker({
    position: new google.maps.LatLng(44.2619309, -88.4153847),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
    });
    var infowindowAppleton = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Appleton</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_02_14.pdf" class="fancybox fancybox.iframe">Designing Low-Volume Roadways and Streets with StreetPave Software</a> | February 14, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_02_18.pdf" class="fancybox fancybox.iframe">Concrete Curing Solutions</a> | February 18, 2010</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerAppleton, 'click', function() {
    infowindowAppleton.open(map, markerAppleton);
    });
	
	
// -------------- Athens
    var markerAthens = new google.maps.Marker({
    position: new google.maps.LatLng(37.9837155, 23.72930969999993),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowAthens = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Athens</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/07_06_21.pdf" class="fancybox fancybox.iframe">A Micromechanical Approach to Computing Linear and Nonlinear Moisture and Temperature Stresses in Concrete Pavements</a> | June 21, 2007</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerAthens, 'click', function() {
    infowindowAthens.open(map, markerAthens);
    });
	
	
// -------------- Atlanta
    var markerAtlanta = new google.maps.Marker({
    position: new google.maps.LatLng(33.7489954, -84.3879824),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowAtlanta = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Atlanta</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/11_06_07.pdf" class="fancybox fancybox.iframe">Developing Apps for Your Training Needs</a> | June 7, 2011</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerAtlanta, 'click', function() {
    infowindowAtlanta.open(map, markerAtlanta);
    });
	
	
// -------------- Austin
    var markerAustin = new google.maps.Marker({
    position: new google.maps.LatLng(30.267153, -97.74306079999997),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowAustin = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Austin</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/08_05_15.pdf" class="fancybox fancybox.iframe">Subbases for Concrete Pavements</a> | May 15, 2008</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerAustin, 'click', function() {
    infowindowAustin.open(map, markerAustin);
    });
	
		
	
// -------------- Baltimore
    var markerBaltimore = new google.maps.Marker({
    position: new google.maps.LatLng(39.2903848, -76.61218930000001),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowBaltimore = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Baltimore</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_09_27.pdf" class="fancybox fancybox.iframe">Your ACPA Digital Toolbox</a> | September 27, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerBaltimore, 'click', function() {
    infowindowBaltimore.open(map, markerBaltimore);
    });
	
	

// -------------- BatonRouge
    var markerBatonRouge = new google.maps.Marker({
    position: new google.maps.LatLng(30.4582829, -91.1403196),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowBatonRouge = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Baton Rouge</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_06_18.pdf" class="fancybox fancybox.iframe">What You Should Know About Dowel Alignment and ACPA&#39;s Dowel Alignment Specification (SP0613-LA-DOTD)</a> | Presented Remotely | June 18, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerBatonRouge, 'click', function() {
    infowindowBatonRouge.open(map, markerBatonRouge);
    });
	





// -------------- Bloomington
    var markerBloomington = new google.maps.Marker({
    position: new google.maps.LatLng(40.4842027, -88.99368729999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=3|FE6256|000000'
	});
    var infowindowBloomington = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Bloomington</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_02_19a.pdf" class="fancybox fancybox.iframe">Concrete&#39;s &#34;Window of Opportunity&#34; - Hydration, Sawing, Curing, and HIPERPAV</a> | February 19, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_02_19b.pdf" class="fancybox fancybox.iframe">ACPA&#39;s New Dowel Alignment Specification</a> | February 19, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_02_19c.pdf" class="fancybox fancybox.iframe">Re-Presentation of Dowel Bar Location Technologies & MIT Scan-2 originally by Tom Yu with FHWA</a> | February 19, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerBloomington, 'click', function() {
    infowindowBloomington.open(map, markerBloomington);
    });


// -------------- Bogota
    var markerBogota = new google.maps.Marker({
    position: new google.maps.LatLng(4.631421, -74.099008),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=6|FE6256|000000'
    });
    var infowindowBogota = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Bogot&aacute;</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_07_17.pdf" class="fancybox fancybox.iframe">Modern Design of Concrete Pavements</a> | July 17, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_17a.pdf" class="fancybox fancybox.iframe">Introduction</a> | July 17, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_17b.pdf" class="fancybox fancybox.iframe">Designing concrete pavement – tying theory to practice</a> | July 17, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_17c.pdf" class="fancybox fancybox.iframe">Which design method do you use for a specific application?</a> | July 17, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_17d.pdf" class="fancybox fancybox.iframe">Over-the-road thickness design methods for new construction</a> | July 17, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_17e.pdf" class="fancybox fancybox.iframe">Concrete overlay introduction and thickness design methods for over-the-road traffic</a> | July 17, 2014</li></ul>'+
				'<hr><ul style="padding-left:20px;"><li style="list-style-type:circle">Simulationeous translation to Spanish during all presentations.</li><li style="list-style-type:circle"><a href="pres/2014asocretoprogram.pdf" class="fancybox fancybox.iframe">Conference and workshop program.</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerBogota, 'click', function() {
    infowindowBogota.open(map, markerBogota);
    });


// -------------- Champaign
    var markerChampaign = new google.maps.Marker({
    position: new google.maps.LatLng(40.1164204, -88.24338290000003),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
	});
    var infowindowChampaign = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Champaign-Urbana</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_03_25.pdf" class="fancybox fancybox.iframe">What You Need to Know about Dowel Bar Alignment and the National Dowel Alignment Guide Specification</a> | March 25, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_03_15.pdf" class="fancybox fancybox.iframe">Why YOU should care more about concrete pavements!</a> | March 15, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerChampaign, 'click', function() {
    infowindowChampaign.open(map, markerChampaign);
    });
	


// -------------- Chicago
    var markerChicago = new google.maps.Marker({
    position: new google.maps.LatLng(41.8781136, -87.62979819999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=33|FE6256|000000'
	});
    var infowindowChicago = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Chicago</h3><ul style="padding-left:20px;">'+
	
	'<li style="list-style-type:circle"><a href="pres/14_07_25b.pdf" class="fancybox fancybox.iframe">Tools of the Trade for Concrete Pavements</a> | July 25, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_25a.pdf" class="fancybox fancybox.iframe">Pervious Concrete Pavement</a> | July 25, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_24.pdf" class="fancybox fancybox.iframe">All About Subgrades and Subbases</a> | July 24, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_23.pdf" class="fancybox fancybox.iframe">Concrete Pavement Design</a> | July 23, 2014</li>'+
				
				'<li style="list-style-type:circle"><a href="pres/14_06_24.pdf" class="fancybox fancybox.iframe">How LCCA Works</a> | June 24, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_05_15b.pdf" class="fancybox fancybox.iframe">What&#39;s Next</a> | May 15, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_05_15a.pdf" class="fancybox fancybox.iframe">Constructing Concrete Pavements</a> | May 15, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_05_14e.pdf" class="fancybox fancybox.iframe">Concrete Overlays</a> | May 14, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_05_14d.pdf" class="fancybox fancybox.iframe">Useful Online Resources</a> | May 14, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_05_14c.pdf" class="fancybox fancybox.iframe">Common JPCP Thickness Design Methods for Over-the-Road Traffic and How They Compare</a> | May 14, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_05_14b.pdf" class="fancybox fancybox.iframe">Which Design Methods to Consider</a> | May 14, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_05_14a.pdf" class="fancybox fancybox.iframe">Designing Concrete Pavements - Tying Theory to Practice</a> | May 14, 2014</li>'+
				
				
				'<li style="list-style-type:circle"><a href="pres/13_07_18a.pdf" class="fancybox fancybox.iframe">Tools of the Trade for Concrete Pavements</a> | July 19, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_07_18b.pdf" class="fancybox fancybox.iframe">Pervious Concrete Pavement</a> | July 19, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_07_18c.pdf" class="fancybox fancybox.iframe">All About Subgrades and Subbases</a> | July 18, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_07_18d.pdf" class="fancybox fancybox.iframe">Concrete Pavement Design</a> | July 17, 2013</li>'+
				
				
				
				'<li style="list-style-type:circle"><a href="pres/13_06_13.pdf" class="fancybox fancybox.iframe">Short-Slab Pavement Design</a> | June 13, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_06_11.pdf" class="fancybox fancybox.iframe">Industrial Design Methods</a> | June 11, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_07_27.pdf" class="fancybox fancybox.iframe">Pervious Concrete</a> | July 27, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_07_26a.pdf" class="fancybox fancybox.iframe">Construction Methods</a> | July 26, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_07_26b.pdf" class="fancybox fancybox.iframe">All About Subgrades and Subbases</a> | July 26, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_07_25.pdf" class="fancybox fancybox.iframe">Concrete Pavement Design</a> | July 25, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_06_20.pdf" class="fancybox fancybox.iframe">ACPA Wiki for Concrete Pavement</a> | June 20, 2012</li>'+
				
				'<li style="list-style-type:circle"><a href="pres/11_10_20.pdf" class="fancybox fancybox.iframe">Joint Design and Layout</a> | October 20, 2011</li>'+
				'<li style="list-style-type:circle"><a href="pres/11_10_19.pdf" class="fancybox fancybox.iframe">Introduction to the PerviousPave Design Procedure</a> | October 19, 2011</li>'+
				'<li style="list-style-type:circle"><a href="pres/11_10_18.pdf" class="fancybox fancybox.iframe">Introduction to the StreetPave Design Procedure</a> | October 18, 2011</li>'+
				'<li style="list-style-type:circle"><a href="pres/11_10_17.pdf" class="fancybox fancybox.iframe">Introduction to the WinPAS Design Procedure</a> | October 17, 2011</li>'+
				
				'<li style="list-style-type:circle"><a href="pres/11_08_04.pdf" class="fancybox fancybox.iframe">PerviousPave</a> | August 4, 2011</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_06_23a.pdf" class="fancybox fancybox.iframe">Jointing Concrete Pavements</a> | June 23, 2010</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_06_23b.pdf" class="fancybox fancybox.iframe">Subgrades and Subbases (For quality concrete pavements)</a> | June 23, 2010</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_06_21.pdf" class="fancybox fancybox.iframe">PerviousPave Software</a> | June 21, 2010</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_03_24.pdf" class="fancybox fancybox.iframe">IndustrialPave Software</a> | March 24, 2010</li>'+
				'<li style="list-style-type:circle"><a href="pres/06_12_13.pdf" class="fancybox fancybox.iframe">About the American Concrete Pavement Association</a> | December 13, 2006</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerChicago, 'click', function() {
    infowindowChicago.open(map, markerChicago);
    });


	
// -------------- Cleveland
    var markerCleveland = new google.maps.Marker({
    position: new google.maps.LatLng(41.4994954, -81.6954088),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowCleveland = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Cleveland</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_11_22.pdf" class="fancybox fancybox.iframe">Concrete Pavement Design with StreetPave Software</a> | November 22, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerCleveland, 'click', function() {
    infowindowCleveland.open(map, markerCleveland);
    });

// -------------- ColumbusIN
    var markerColumbusIN = new google.maps.Marker({
    position: new google.maps.LatLng(38.93114739521786, -85.22580770058596),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowColumbusIN = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Columbus (IN)</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_08_08.pdf" class="fancybox fancybox.iframe">AASHTO Pavement ME Design Guide</a> | August 8, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerColumbusIN, 'click', function() {
    infowindowColumbusIN.open(map, markerColumbusIN);
    });

// -------------- ColumbusOH
    var markerColumbusOH = new google.maps.Marker({
    position: new google.maps.LatLng(39.9611755, -82.99879420000002),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
	});
    var infowindowColumbusOH = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Columbus (OH)</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_11_21a.pdf" class="fancybox fancybox.iframe">Concrete Pavement Design with StreetPave Software</a> | November 21, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_11_21b.pdf" class="fancybox fancybox.iframe">The Evolution of Concrete Pavement Design</a> | November 21, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerColumbusOH, 'click', function() {
    infowindowColumbusOH.open(map, markerColumbusOH);
    });


// -------------- Denver
    var markerDenver = new google.maps.Marker({
    position: new google.maps.LatLng(39.737567, -104.98471790000002),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowDenver = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Denver</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/09_02_11.pdf" class="fancybox fancybox.iframe">Optimization of Dowel Bars and Tie Bars</a> | February 11, 2009</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerDenver, 'click', function() {
    infowindowDenver.open(map, markerDenver);
    });


// -------------- DesMoines
    var markerDesMoines = new google.maps.Marker({
    position: new google.maps.LatLng(41.6005448, -93.60910639999997),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
	});
    var infowindowDesMoines = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Des Moines</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_01_30.pdf" class="fancybox fancybox.iframe">Comparison of AASHTO ME, AASHTO 93 and StreetPave</a> | January 30, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_02_03.pdf" class="fancybox fancybox.iframe">There&#39;s a Concrete App for That!</a> | February 3, 2010</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerDesMoines, 'click', function() {
    infowindowDesMoines.open(map, markerDesMoines);
    });




// -------------- Edmonton
    var markerEdmonton = new google.maps.Marker({
    position: new google.maps.LatLng(53.544389, -113.49092669999999),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowEdmonton = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Edmonton</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="docs/TAC%202011.pdf" class="fancybox fancybox.iframe">Structural and Hydrological Design of Sustainable Pervious Concrete Pavements</a> | 2011 TAC</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerEdmonton, 'click', function() {
    infowindowEdmonton.open(map, markerEdmonton);
    });



// -------------- Guayaquil
    var markerGuayaquil = new google.maps.Marker({
    position: new google.maps.LatLng(-2.203816, -79.89745299999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=4|FE6256|000000'
    });
    var infowindowGuayaquil = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Guayaquil</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_06_14.pdf" class="fancybox fancybox.iframe">Modern Techniques for Concrete Pavement Design</a> | June 14, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_06_13a.pdf" class="fancybox fancybox.iframe">StreetPave - ACPA Mechanistic Design Method</a> | June 13, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_06_13b.pdf" class="fancybox fancybox.iframe">WinPAS - AASHTO 1993</a> | June 13, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_06_13c.pdf" class="fancybox fancybox.iframe">Jointing Concrete Pavements</a> | June 13, 2012</li></ul>'+
				'<hr><ul style="padding-left:20px;"><li style="list-style-type:circle">Simulationeous translation to Spanish during all presentations.</li><li style="list-style-type:circle"><a href="pres/ecuadorprogram.pdf" class="fancybox fancybox.iframe">Conference and workshop program.</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerGuayaquil, 'click', function() {
    infowindowGuayaquil.open(map, markerGuayaquil);
    });


// -------------- Harrisburg
    var markerHarrisburg = new google.maps.Marker({
    position: new google.maps.LatLng(40.2737002, -76.88441790000002),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=3|FE6256|000000'
	});
    var infowindowHarrisburg = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Harrisburg</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_01_18.pdf" class="fancybox fancybox.iframe">ACPA Web Applications for YOUR Toolbox</a> | January 18, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/08_01_30.pdf" class="fancybox fancybox.iframe">Concrete Intersections: A Guide for Design and Construction</a> | January 30, 2008</li>'+
				'<li style="list-style-type:circle"><a href="pres/08_01_29.pdf" class="fancybox fancybox.iframe">Subgrades and Subbases for Concrete Pavements</a> | January 29, 2008</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerHarrisburg, 'click', function() {
    infowindowHarrisburg.open(map, markerHarrisburg);
    });



// -------------- Houston
    var markerHouston = new google.maps.Marker({
    position: new google.maps.LatLng(29.7601927, -95.36938959999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowHouston = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Houston</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_11_02.pdf" class="fancybox fancybox.iframe">How We Got to Where We Are (and a discussion on the elephant in the room)</a> | November 2, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerHouston, 'click', function() {
    infowindowHouston.open(map, markerHouston);
    });
	
	
// -------------- Indianapolis
    var markerIndianapolis = new google.maps.Marker({
    position: new google.maps.LatLng(39.768403, -86.15806800000001),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=4|FE6256|000000'
    });
    var infowindowIndianapolis = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Indianapolis</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_02_21.pdf" class="fancybox fancybox.iframe">Ensuring Quality in the Concrete Paving Process</a> | February 21, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_02_21b.pdf" class="fancybox fancybox.iframe">Pervious Concrete</a> | February 21, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_02_21c.pdf" class="fancybox fancybox.iframe">New Concrete Pavements</a> | February 21, 2012</li>'+

				'<li style="list-style-type:circle"><a href="pres/09_01_27.pdf" class="fancybox fancybox.iframe">Design and Jointing of Concrete Roundabouts</a> | January 27, 2009</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerIndianapolis, 'click', function() {
    infowindowIndianapolis.open(map, markerIndianapolis);
    });
	
	




// -------------- Kansas City
    var markerKansasCity = new google.maps.Marker({
    position: new google.maps.LatLng(38.9822282, -94.6707917),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=6|FE6256|000000'
    });
    var infowindowKansasCity = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Kansas City</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_11_08.pdf" class="fancybox fancybox.iframe">StreetPave 12 Design Software</a> | November 8, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_05_15.pdf" class="fancybox fancybox.iframe">ACPA Resources Center</a> | May 15, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_05_14.pdf" class="fancybox fancybox.iframe">Technical Publishing</a> | May 14, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_03_02.pdf" class="fancybox fancybox.iframe">ACPA Resources</a> | March 2, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/09_11_10.pdf" class="fancybox fancybox.iframe">Concrete Sustainability</a> | November 11, 2009</li>'+
				'<li style="list-style-type:circle"><a href="pres/06_11_07.pdf" class="fancybox fancybox.iframe">Concrete Pavement Restoration</a> | November 7, 2006</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerKansasCity, 'click', function() {
    infowindowKansasCity.open(map, markerKansasCity);
    });


// -------------- Lagos
    var markerLagos = new google.maps.Marker({
    position: new google.maps.LatLng(6.441158, 3.4179770000000644),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowLagos = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Lagos</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_05_10.pdf" class="fancybox fancybox.iframe">Why YOU should care about concrete pavements!</a> | May 10, 2012</li></ul>'+
				'<hr><ul style="padding-left:20px;"><li style="list-style-type:circle"><a href="pres/lagospaper.pdf" class="fancybox fancybox.iframe">Local Nigerian newspaper coverage of the event.</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerLagos, 'click', function() {
    infowindowLagos.open(map, markerLagos);
    });
	


// -------------- LasVegas
    var markerLasVegas = new google.maps.Marker({
    position: new google.maps.LatLng(36.114646, -115.17281600000001),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=3|FE6256|000000'
    });
    var infowindowLasVegas = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Las Vegas</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_01_23.pdf" class="fancybox fancybox.iframe">Proper Use of Stringless Slipform Paving Technology</a> | January 23, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_02_07.pdf" class="fancybox fancybox.iframe">Basic Principles of Jointing Concrete Pavements</a> | February 7, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/11_11_03.pdf" class="fancybox fancybox.iframe">Tools of the Trade for 	Concrete Pavement Design</a> | November 3, 2011</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerLasVegas, 'click', function() {
    infowindowLasVegas.open(map, markerLasVegas);
    });

// -------------- Louisville
    var markerLouisville = new google.maps.Marker({
    position: new google.maps.LatLng(38.2526647, -85.75845570000001),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=6|FE6256|000000'
    });
    var infowindowLouisville = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Louisville</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_12_12.pdf" class="fancybox fancybox.iframe">Industrial Concrete Pavement Thickness Design Methods</a> | December 12, 2103</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_10_30.pdf" class="fancybox fancybox.iframe">Industrial Concrete Pavement Thickness Design Methods</a> | October 30, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_03_14.pdf" class="fancybox fancybox.iframe">Concrete Overlays</a> | March 14, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_03_13a.pdf" class="fancybox fancybox.iframe">Mainline Paving</a> | March 13, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_03_13b.pdf" class="fancybox fancybox.iframe">Resources</a> | March 13, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_08_07.pdf" class="fancybox fancybox.iframe">AASHTO Pavement ME Design Guide</a> | August 7, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerLouisville, 'click', function() {
    infowindowLouisville.open(map, markerLouisville);
    });


// -------------- Loveland
    var markerLoveland = new google.maps.Marker({
    position: new google.maps.LatLng(40.4047, -105.0858),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=4|FE6256|000000'
	});
    var infowindowLoveland = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Loveland</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_03_19b.pdf" class="fancybox fancybox.iframe">AASHTOWare Pavement ME (MEPDG or DARWin-ME) Design</a> | March 19, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_03_19a.pdf" class="fancybox fancybox.iframe">Bonded Concrete Overlay on Asphalt Pavements Design Procedure - BCOA-ME</a> | March 19, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_03_20b.pdf" class="fancybox fancybox.iframe">Managing Movement in Concrete Pavements with Joints</a> | March 20, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_03_20a.pdf" class="fancybox fancybox.iframe">Managing Movement - Thickness Design Methods</a> | March 20, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerLoveland, 'click', function() {
    infowindowLoveland.open(map, markerLoveland);
    });





// -------------- Lyon
    var markerLyon = new google.maps.Marker({
    position: new google.maps.LatLng(45.72954332232393, 5.190611812194774),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowLyon = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Lyon</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_11_07.pdf" class="fancybox fancybox.iframe">Introduction to Concrete Pavements</a> | Presented Remotely | November 7, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerLyon, 'click', function() {
    infowindowLyon.open(map, markerLyon);
    });
	


// -------------- MarcoIsland
    var markerMarcoIsland = new google.maps.Marker({
    position: new google.maps.LatLng(25.9405556, -81.71472219999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowMarcoIsland = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Marco Island</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_11_30.pdf" class="fancybox fancybox.iframe">ACPA&#39;s New Dowel Alignment Specification</a> | November 30, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerMarcoIsland, 'click', function() {
    infowindowMarcoIsland.open(map, markerMarcoIsland);
    });
	


// -------------- Medellin
    var markerMedellin = new google.maps.Marker({
    position: new google.maps.LatLng(6.242366, -75.579212),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=6|FE6256|000000'
    });
    var infowindowMedellin = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Medell&iacute;n</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_07_18.pdf" class="fancybox fancybox.iframe">Modern Design of Concrete Pavements</a> | July 18, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_18a.pdf" class="fancybox fancybox.iframe">Introduction</a> | July 18, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_18b.pdf" class="fancybox fancybox.iframe">Designing concrete pavement – tying theory to practice</a> | July 18, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_18c.pdf" class="fancybox fancybox.iframe">Which design method do you use for a specific application?</a> | July 18, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_18d.pdf" class="fancybox fancybox.iframe">Over-the-road thickness design methods for new construction</a> | July 18, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_07_18e.pdf" class="fancybox fancybox.iframe">Concrete overlay introduction and thickness design methods for over-the-road traffic</a> | July 18, 2014</li></ul>'+
				'<hr><ul style="padding-left:20px;"><li style="list-style-type:circle">Simulationeous translation to Spanish during all presentations.</li><li style="list-style-type:circle"><a href="pres/2014asocretoprogram.pdf" class="fancybox fancybox.iframe">Conference and workshop program.</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerMedellin, 'click', function() {
    infowindowMedellin.open(map, markerMedellin);
    });





// -------------- MexicoCity
    var markerMexicoCity = new google.maps.Marker({
    position: new google.maps.LatLng(19.4326077, -99.13320799999997),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=14|FE6256|000000'
    });
    var infowindowMexicoCity = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Mexico City</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_02_27c.pdf" class="fancybox fancybox.iframe">Must-Know Online Resources</a> | February 27, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_02_27b.pdf" class="fancybox fancybox.iframe">TCPavement OptiPave</a> | February 27, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_02_27a.pdf" class="fancybox fancybox.iframe">Concrete Overlay Introduction and Thickness Design Methods for Over-the-Road Traffic</a> | February 27, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_02_26c.pdf" class="fancybox fancybox.iframe">Over-the-Road Traffic Thickness Design Methods for New Construction</a> | February 26, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_02_26b.pdf" class="fancybox fancybox.iframe">Which Design Method Do You Need for a Specific Application</a> | February 26, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_02_26a.pdf" class="fancybox fancybox.iframe">Designing Concrete Pavements - From Theory to Practice</a> | February 26, 2014</li></ul>'+
								
				
				'<li style="list-style-type:circle"><a href="pres/13_08_28e.pdf" class="fancybox fancybox.iframe">Concrete Pavement Resources</a> | August 28, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_08_28d.pdf" class="fancybox fancybox.iframe">MEPDG / DARWin-ME / AASHTOWare Pavement ME</a> | August 28, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_08_28c.pdf" class="fancybox fancybox.iframe">Other Design Methods</a> | August 28, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_08_28b.pdf" class="fancybox fancybox.iframe">Concrete Overlays</a> | August 28, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_08_28a.pdf" class="fancybox fancybox.iframe">Life-Cycle Cost Analysis for Concrete Pavements</a> | August 28, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_08_27c.pdf" class="fancybox fancybox.iframe">Basic Principles of Concrete Pavement Design</a> | August 27, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_08_27b.pdf" class="fancybox fancybox.iframe">AASHTO 93 / WinPAS</a> | August 27, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_08_27a.pdf" class="fancybox fancybox.iframe">StreetPave</a> | August 27, 2013</li></ul>'+
				'<hr><ul style="padding-left:20px;"><li style="list-style-type:circle">Simulationeous translation to Spanish during all presentations.</li>'+	
				'</ul></div>'
    });
    google.maps.event.addListener(markerMexicoCity, 'click', function() {
    infowindowMexicoCity.open(map, markerMexicoCity);
    });

// -------------- Milwaukee
    var markerMilwaukee = new google.maps.Marker({
    position: new google.maps.LatLng(43.0389025, -87.90647360000003),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
    });
    var infowindowMilwaukee = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Milwaukee</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/08_03_12.pdf" class="fancybox fancybox.iframe">Joint Layout and Design</a> | March 12, 2008</li>'+
				'<li style="list-style-type:circle"><a href="pres/07_03_03.pdf" class="fancybox fancybox.iframe">The Big Picture of Transportation in the US</a> | March 3, 2007</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerMilwaukee, 'click', function() {
    infowindowMilwaukee.open(map, markerMilwaukee);
    });


// -------------- Minneapolis
    var markerMinneapolis = new google.maps.Marker({
    position: new google.maps.LatLng(44.983334, -93.26666999999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowMinneapolis = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Minneapolis</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/11_03_11.pdf" class="fancybox fancybox.iframe">Free Draining Bases</a> | March 11, 2011</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerMinneapolis, 'click', function() {
    infowindowMinneapolis.open(map, markerMinneapolis);
    });


// -------------- Montreal
    var markerMontreal = new google.maps.Marker({
    position: new google.maps.LatLng(45.5086699, -73.55399249999999),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=6|FE6256|000000'
    });
    var infowindowMontreal = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Montreal</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_11_12a.pdf" class="fancybox fancybox.iframe">Why Choose Concrete Pavements</a> | November 12, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_11_12b.pdf" class="fancybox fancybox.iframe">Designing Concrete Pavement</a> | November 12, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_11_12c.pdf" class="fancybox fancybox.iframe">Common JPCP Thickness Design Methods</a> | November 12, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_11_12d.pdf" class="fancybox fancybox.iframe">Other Design Methods</a> | November 12, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_11_12e.pdf" class="fancybox fancybox.iframe">Must-Know Online Resources</a> | November 12, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_11_13.pdf" class="fancybox fancybox.iframe">Concrete Overlays</a> | November 13, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerMontreal, 'click', function() {
    infowindowMontreal.open(map, markerMontreal);
    });




// -------------- Nashville
    var markerNashville = new google.maps.Marker({
    position: new google.maps.LatLng(36.1666667, -86.78333329999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowNashville = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Nashville</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/10_03_09.pdf" class="fancybox fancybox.iframe">Drainable Base Layers Revisited</a> | March 9, 2010</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerNashville, 'click', function() {
    infowindowNashville.open(map, markerNashville);
    });



// -------------- OklahomaCity
    var markerOklahomaCity = new google.maps.Marker({
    position: new google.maps.LatLng(35.4822, -97.5350),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowOklahomaCity = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Oklahoma City</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_03_11.pdf" class="fancybox fancybox.iframe">Comparison of Street and Highway Design Methods</a> | March 11, 2014</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerOklahomaCity, 'click', function() {
    infowindowOklahomaCity.open(map, markerOklahomaCity);
    });






// -------------- Orlando
    var markerOrlando = new google.maps.Marker({
    position: new google.maps.LatLng(28.5383355, -81.37923649999999),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=3|FE6256|000000'
    });
    var infowindowOrlando = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Orlando</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/09_12_03a.pdf" class="fancybox fancybox.iframe">Permeable Subbases: ACPA&#39;s Perspective, Cost Effectiveness, and Alternatives</a> | December 3, 3009</li>'+
				'<li style="list-style-type:circle"><a href="pres/09_12_03b.pdf" class="fancybox fancybox.iframe">Troubleshooting Resources Available to Contractors/Members</a> | Handout: <a href="pres/09_12_03bHandout.pdf" class="fancybox fancybox.iframe">Concrete Pavement Troubleshooting Resources</a> | December 3, 3009</li>'+
				'<li style="list-style-type:circle"><a href="pres/06_11_29.pdf" class="fancybox fancybox.iframe">P4L Promotions Update</a> | November 29, 2006</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerOrlando, 'click', function() {
    infowindowOrlando.open(map, markerOrlando);
    });



// -------------- PalmSprings
    var markerPalmSprings = new google.maps.Marker({
    position: new google.maps.LatLng(33.8302961, -116.54529209999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
    });
    var infowindowPalmSprings = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Palm Springs</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/11_12_01a.pdf" class="fancybox fancybox.iframe">Overlay Design and Construction Resources</a> | December 1, 2011</li>'+
				'<li style="list-style-type:circle"><a href="pres/11_12_01b.pdf" class="fancybox fancybox.iframe">Introducing the New LCCA Guide by ACPA</a> | December 1, 2011</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerPalmSprings, 'click', function() {
    infowindowPalmSprings.open(map, markerPalmSprings);
    });
	
	



// -------------- Pittsburg
    var markerPittsburg = new google.maps.Marker({
    position: new google.maps.LatLng(40.44062479999999, -79.99588640000002),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowPittsburg = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Pittsburg</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/11_05_17.pdf" class="fancybox fancybox.iframe">Projects Update</a> | March 17, 2011</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerPittsburg, 'click', function() {
    infowindowPittsburg.open(map, markerPittsburg);
    });



// -------------- QuebecCity
    var markerQuebecCity = new google.maps.Marker({
    position: new google.maps.LatLng(46.8032826, -71.242796),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
    });
    var infowindowQuebecCity = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Quebec City</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_07_09a.pdf" class="fancybox fancybox.iframe">Pavement Thickness Design Workshop - Intro and USA Design</a> | July 9, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_07_09b.pdf" class="fancybox fancybox.iframe">MEPDG/DARWin-ME/Pavement ME Design</a> | July 9, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerQuebecCity, 'click', function() {
    infowindowQuebecCity.open(map, markerQuebecCity);
    });


// -------------- Reno
    var markerReno = new google.maps.Marker({
    position: new google.maps.LatLng(39.5296329, -119.8138027),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowReno = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Reno</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/11_11_02.pdf" class="fancybox fancybox.iframe">Tools of the Trade for Concrete Pavement Design</a> | November 2, 2011</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerReno, 'click', function() {
    infowindowReno.open(map, markerReno);
    });


// -------------- RioGrande
    var markerRioGrande = new google.maps.Marker({
    position: new google.maps.LatLng(18.38813, -65.75494500000002),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
	});
    var infowindowRioGrande = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Rio Grande</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_12_03.pdf" class="fancybox fancybox.iframe">Long-Term Vision of the ACPA Digital Toolbox</a> | December 3, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerRioGrande, 'click', function() {
    infowindowRioGrande.open(map, markerRioGrande);
    });
	
		
	

// -------------- Sacramento
    var markerSacramento = new google.maps.Marker({
    position: new google.maps.LatLng(38.5815719, -121.49439960000001),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowSacramento = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Sacramento</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/10_09_15.pdf" class="fancybox fancybox.iframe">Structural and Hydrological Design of Pervious Concrete Pavements Using PerviousPave</a> | September 15, 2010</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerSacramento, 'click', function() {
    infowindowSacramento.open(map, markerSacramento);
    });




// -------------- SaltLakeCity 
    var markerSaltLakeCity = new google.maps.Marker({
    position: new google.maps.LatLng(40.7607793, -111.89104739999999),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=5|FE6256|000000'
    });
    var infowindowSaltLakeCity = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Salt Lake City</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/13_01_22.pdf" class="fancybox fancybox.iframe">Concrete Paving Trends Across the U.S.</a> | January 22, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_01_19a.pdf" class="fancybox fancybox.iframe">ACPA - We&#39;ve Got an App for That!</a> | January 19, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_01_19b.pdf" class="fancybox fancybox.iframe">Concrete Curing Solutions</a> | January 19, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_01_20a.pdf" class="fancybox fancybox.iframe">Green Up Your Roadway</a> | January 20, 2010</li>'+
				'<li style="list-style-type:circle"><a href="pres/10_01_20b.pdf" class="fancybox fancybox.iframe">Recycling Concrete Pavements</a> | January 20, 2010</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerSaltLakeCity, 'click', function() {
    infowindowSaltLakeCity.open(map, markerSaltLakeCity);
    });

// -------------- SanFransisco 
    var markerSanFransisco = new google.maps.Marker({
    position: new google.maps.LatLng(37.7749295, -122.41941550000001),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
    });
    var infowindowSanFransisco = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>San Fransisco / Berkeley</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/08_08_19.pdf" class="fancybox fancybox.iframe">Problems with and an Alternative to Permeable (Open-Graded) Subbases for Use in Jointed Plain Concrete Pavement Structures</a> | August 19, 2008</li>'+
				'<li style="list-style-type:circle"><a href="pres/08_08_14.pdf" class="fancybox fancybox.iframe">Potential Relative Humidity and Temperature Gradient Effects on Diamond Ground Concrete Pavement </a> | August 14, 2008</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerSanFransisco, 'click', function() {
    infowindowSanFransisco.open(map, markerSanFransisco);
    });



// -------------- Seattle 
    var markerSeattle = new google.maps.Marker({
    position: new google.maps.LatLng(47.6062095, -122.3320708),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowSeattle = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Seattle</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_09_20.pdf" class="fancybox fancybox.iframe">Trends in Specification and Costs of Subbases</a> | September 20, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerSeattle, 'click', function() {
    infowindowSeattle.open(map, markerSeattle);
    });




// -------------- Springfield 
    var markerSpringfield = new google.maps.Marker({
    position: new google.maps.LatLng(39.78172130000001, -89.65014810000002),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=1|FE6256|000000'
    });
    var infowindowSpringfield = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Springfield</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/11_02_09.pdf" class="fancybox fancybox.iframe">Welcome to the Concrete Cloud</a> | February 9, 2011</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerSpringfield, 'click', function() {
    infowindowSpringfield.open(map, markerSpringfield);
    });


// -------------- Toronto 
    var markerToronto = new google.maps.Marker({
    position: new google.maps.LatLng(43.653226, -79.38318429999998),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=14|FE6256|000000'
    });
    var infowindowToronto = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Toronto</h3><ul style="padding-left:20px;">'+
				
				'<li style="list-style-type:circle"><a href="pres/14_04_29e.pdf" class="fancybox fancybox.iframe">What&#39;s Next</a> | April 29, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_29d.pdf" class="fancybox fancybox.iframe">Life-Cycle Cost Analysis</a> | April 29, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_29c.pdf" class="fancybox fancybox.iframe">Jointing - Types, Details and Layout</a> | April 29, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_29b.pdf" class="fancybox fancybox.iframe">Jointing - A Download</a> | April 29, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_29a.pdf" class="fancybox fancybox.iframe">Constructing Concrete Pavements</a> | April 29, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_28f.pdf" class="fancybox fancybox.iframe">Concrete Overlays</a> | April 28, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_28e.pdf" class="fancybox fancybox.iframe">Desktop Tools Aren&#39;t Dead Yet</a> | April 28, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_28d.pdf" class="fancybox fancybox.iframe">Must-Know Online Resources</a> | April 28, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_28c.pdf" class="fancybox fancybox.iframe">Other Concrete Pavement Design Methods</a> | April 28, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_28b.pdf" class="fancybox fancybox.iframe">Common JPCP Thickness Design Methods for Over-the-Road Traffic and How They Compare</a> | April 28, 2014</li>'+
				'<li style="list-style-type:circle"><a href="pres/14_04_28a.pdf" class="fancybox fancybox.iframe">Designing Concrete Pavements - Tying Theory to Practice</a> | April 28, 2014</li>'+
				
				
				'<li style="list-style-type:circle"><a href="pres/13_04_04.pdf" class="fancybox fancybox.iframe">Design of Concrete Overlays</a> | April 4, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_01_18a.pdf" class="fancybox fancybox.iframe">Introduction to the PerviousPave Design Procedure</a> | January 18, 2013</li>'+
				'<li style="list-style-type:circle"><a href="pres/13_01_18b.pdf" class="fancybox fancybox.iframe">Pervious Concrete Pavement</a> | January 18, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerToronto, 'click', function() {
    infowindowToronto.open(map, markerToronto);
    });



// -------------- WashingtonDC
    var markerWashingtonDC = new google.maps.Marker({
    position: new google.maps.LatLng(38.90723089999999, -77.03646409999999),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
    });
    var infowindowWashingtonDC = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Washington, DC</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/14_01_13.pdf" class="fancybox fancybox.iframe">Pavement-ME / MEPDG Local Calibration Comparisons</a> | Developed by Jim Mack (Cemex) | January 13, 2014</li>'+
				'<li style="list-style-type:circle"><a href="https://www.youtube.com/watch?feature=player_embedded&v=4MEZqfIzW38" target="_blank">On-Time Arrival</a> | <a href="docs/YPT_Winter_Spring_2013.pdf" class="fancybox fancybox.iframe">2013 TRB Six Minute Pitch</a> | January 15, 2013</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerWashingtonDC, 'click', function() {
    infowindowWashingtonDC.open(map, markerWashingtonDC);
    });






// -------------- Winnipeg
    var markerWinnipeg = new google.maps.Marker({
    position: new google.maps.LatLng(49.8997541, -97.1374937),
    map: map,
	icon: 'http://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=2|FE6256|000000'
    });
    var infowindowWinnipeg = new google.maps.InfoWindow({
    
	content: '<div style="padding: 0px 25px 20px 25px"><h3>Winnipeg</h3><ul style="padding-left:20px;">'+
				'<li style="list-style-type:circle"><a href="pres/12_05_24a.pdf" class="fancybox fancybox.iframe">Concrete Overlays</a> | May 24, 2012</li>'+
				'<li style="list-style-type:circle"><a href="pres/12_05_24b.pdf" class="fancybox fancybox.iframe">Repair and Rehabilitation of Concrete Pavements</a> | May 24, 2012</li>'+
				'</ul></div>'
    });
    google.maps.event.addListener(markerWinnipeg, 'click', function() {
    infowindowWinnipeg.open(map, markerWinnipeg);
    });





	

  
}

google.maps.event.addDomListener(window, 'load', initialize);

  //=================================== Lightbox  ===========================================// 
  $('.fancybox').fancybox({
    'overlayOpacity'  : 0.7,
    'overlayColor'    : '#000000',
    'transitionIn'    : 'elastic',
    'transitionOut'   : 'elastic',
    'easingIn'        : 'easeOutBack',
    'easingOut'       : 'easeInBack',
    'speedIn'       : '700',
    'centerOnScroll'  : true,
    'titlePosition'     : 'over'
  });

  //=================================== Subtmit Form  ====================================//
  $('.form-contact').submit(function(event) {  
    event.preventDefault();  
    var url = $(this).attr('action');  
    var datos = $(this).serialize();  
    $.get(url, datos, function(resultado) {  
      $('.result').html(resultado);  
    });  
  });  
  
  //=============================  Nice scroll bar Body =================================//
  $("html").niceScroll({
    background:"transparent",
    cursorcolor:"#555",
    cursorwidth:8, 
    boxzoom:true, 
    autohidemode:false,
    zindex:99999,
    cursorborder:"0",
  });

  //=================================== Hover Functions ========================================//
  $('.botton,.moving').hover(function() {
    $(this).toggleClass('animated bounce');
  });

  //=================================== Scroll Functions ========================================//
  $(window).scroll(function() {

      $('.highlight_info .divisor').each(function(){
        var imagePos = $(this).offset().top;

        var topOfWindow = $(window).scrollTop();
          if (imagePos < topOfWindow+400) {
            $(this).addClass("animated bounceInLeft").css("opacity", "1");
          }
        });

      $('.highlight_info .divisor.right').each(function(){
        var imagePos = $(this).offset().top;

        var topOfWindow = $(window).scrollTop();
          if (imagePos < topOfWindow+400) {
            $(this).addClass("animated bounceInRight").css("opacity", "1");
          }
        });

      $('.header_section .vertical').each(function(){
        var imagePos = $(this).offset().top;

        var topOfWindow = $(window).scrollTop();
          if (imagePos < topOfWindow+400) {
            $(this).addClass("animated bounceInDown").css("opacity", "1");
          }
        });
    });  

  //=================================== Portfolio Filters  ==============================//

  $(window).load(function(){
      var $container = $('.portfolioContainer');
      $container.isotope({
          filter: '*',
          animationOptions: {
              duration: 750,
              easing: 'linear',
              queue: false
          }
      });
   
      $('.portfolioFilter a').click(function(){
          $('.portfolioFilter .current').removeClass('current');
          $(this).addClass('current');
   
          var selector = $(this).attr('data-filter');
          $container.isotope({
              filter: selector,
              animationOptions: {
                  duration: 750,
                  easing: 'linear',
                  queue: false
              }
           });
           return false;
      }); 
  });

})(jQuery);

  //=================================== Background Moving ====================================//
   // speed in milliseconds
   var scrollSpeed = 50;
   // set the default position
   var current = 0;
   // set the direction
   var direction = 'h';
   function bgscroll(){
   // 1 pixel row at a time
   current -= 1;
   // move the background with backgrond-position css properties
   $('div.testimonials').css("backgroundPosition", (direction == 'h') ? current+"px 0" : "0 " + current+"px");
    }
    //Calls the scrolling function repeatedly
    setInterval("bgscroll()", scrollSpeed);
