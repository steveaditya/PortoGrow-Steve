Chart.defaults.global.defaultFontFamily = 'Nunito', '-apple-system,system-ui,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
Chart.defaults.global.defaultFontColor = '#858796';

var ctx3 = document.getElementById("myPieCharttt");
var myPieCharttt = new Chart(ctx3, {
  type: 'doughnut',
  data: {
    labels: ["BTC", "ETH", "XEM", "XRP"],
    datasets: [{
      data: [100812.29, 65151.64, 55151.64, 49090.98],
      backgroundColor: ['#02716c', '#0E0F23', '#4682B4','#EEE8AA','#FFC067'],
      hoverBorderColor: "rgba(234, 236, 244, 1)",
    }],
  },
  options: {
    maintainAspectRatio: false,
    tooltips: {
      backgroundColor: "rgb(255,255,255)",
      bodyFontColor: "#858796",
      borderColor: '#dddfeb',
      borderWidth: 1,
      xPadding: 15,
      yPadding: 15,
      displayColors: false,
      caretPadding: 10,
    },
    legend: {
      display: false
    },
    cutoutPercentage: 80,
  },
});