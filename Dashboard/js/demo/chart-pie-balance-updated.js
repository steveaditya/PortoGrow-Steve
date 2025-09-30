Chart.defaults.global.defaultFontFamily = 'Nunito', '-apple-system,system-ui,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';
Chart.defaults.global.defaultFontColor = '#858796';

var ctx2 = document.getElementById("myPieChartt");
var myPieChartt = new Chart(ctx2, {
  type: 'doughnut',
  data: {
    labels: ["Wallet 1", "Wallet 2", "Wallet 3", "Wallet 4", "Wallet 5"],
    datasets: [{
      data: [10101.20, 14521.42, 3000.20, 4132.56, 23145.74],
      backgroundColor: ['#02716c', '#0E0F23', '#4682B4','#FFF5B7','#FFD100'],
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