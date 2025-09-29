$(document).ready(function(){
  $('.my-responsive-carousel').slick({
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 4,      // Default: 4 slide untuk layar besar
    slidesToScroll: 4,    // Default: gulir 4 slide
    responsive: [
      {
        // Breakpoint untuk Desktop kecil / Tablet besar (lebar maks 1024px)
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        // Breakpoint untuk Tablet (lebar maks 600px)
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        // Breakpoint untuk Mobile (lebar maks 480px)
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
});