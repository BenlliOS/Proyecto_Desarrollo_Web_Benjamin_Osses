document.addEventListener('DOMContentLoaded', function() {
    crearGrafico(); 
});


async function crearGrafico() {
    try {

        const [respuestaDia, respuestaTipo, respuestaMes] = await Promise.all([
            fetch('/api/stats/avisos-por-dia'),
            fetch('/api/stats/avisos-por-tipo'),
            fetch('/api/stats/avisos-por-mes-tipo')
        ]);


        const datosDia = await respuestaDia.json();
        const datosTipo = await respuestaTipo.json();
        const datosMes = await respuestaMes.json();


        GraficoDia(datosDia);
        GraficoTipo(datosTipo);
        GraficoMes(datosMes);

    } catch (error) {
        console.error("Error de los graficos:", error);

        document.getElementById('chart-container-dia').innerText = 'No se pudo cargar los datos';
        document.getElementById('chart-container-tipo').innerText = 'No se pudo cargar los datos';
        document.getElementById('chart-container-mes').innerText = 'No se pudo cargar los datos';
    }
}


function GraficoDia(data) {
    Highcharts.chart('chart-container-dia', {
        chart: {
            type: 'line'
        },
        title: {
            text: 'Avisos de Adopción por Día'
        },
        xAxis: {
            type: 'datetime',
            title: {
                text: 'Día' 
            }
        },
        yAxis: {
            title: {
                text: 'Cantidad de Avisos' 
            },
            min: 0
        },
        series: [{
            name: 'Avisos',
            data: data 
        }],
        legend: {
            enabled: false
        }
    });
}


function GraficoTipo(data) {
    Highcharts.chart('chart-container-tipo', {
        chart: {
            type: 'pie'
        },
        title: {
            text: 'Total de Avisos por Tipo de Mascota'
        },
        tooltip: {
            pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
        },
        plotOptions: {
            pie: {
                allowPointSelect: true,
                cursor: 'pointer',
                dataLabels: {
                    enabled: true,
                    format: '<b>{point.name}</b>: {point.y}' 
                }
            }
        },
        series: [{
            name: 'Mascotas',
            colorByPoint: true,
            data: data 
        }]
    });
}



function GraficoMes(data) {
    Highcharts.chart('chart-container-mes', {
        chart: {
            type: 'column' 
        },
        title: {
            text: 'Avisos por Mes (Gatos vs. Perros)'
        },
        xAxis: {
            categories: data.categories, 
            title: {
                text: 'Mes'
            }
        },
        yAxis: {
            min: 0,
            title: {
                text: 'Cantidad de Avisos'
            }
        },
        series: data.series 
    });
}