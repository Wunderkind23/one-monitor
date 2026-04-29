import { offset } from "@popperjs/core";
import { formatNumber } from "./helpers";

//function for trend line chart
export function getAreaChartOptions (xaxisflag=false, datalabelflag=false, categories, left=2) {
  return {
    chart: {
      height: "100%",
      maxWidth: "100%",
      type: "area",
      fontFamily: "Inter, sans-serif",
      dropShadow: {
        enabled: false,
      },
      toolbar: {
        show: false,
      },
    },
    tooltip: {
      enabled: true,
      x: {
        show: false,
      },
      y: {
        formatter: function formatNumber(value) {
            return value
        }
      }
    },
    fill: {
      type: "gradient",
      gradient: {
        opacityFrom: 0.55,
        opacityTo: 0.3,
        shade: "#1C64F2",
        gradientToColors: ["#1C64F2"],
      },
    },
    dataLabels: {
      enabled: datalabelflag,
    },
    stroke: {
      width: 0.1,
    },
    grid: {
      show: false,
      strokeDashArray: 4,
      padding: {
        left: left,
        right: 0,
        top: 0
      },
    },
    xaxis: {
      categories: categories,
      labels: {
        show: xaxisflag,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      show: false,
    },
  }

}


// function for column trend chart
export function getBarChartOptions(categories) {

  return {
  // colors: ['#9061F9', '#FDBA8C'],
  chart: {
    type: 'bar',
    //height: 140,
    fontFamily: 'Century Gothic,sans-serif',
    foreColor: '#4B5563',
    toolbar: {
      show: false
    }
  },
  plotOptions: {
    bar: {
      distributed: true,
      horizontal: true,
      columnWidth: '100%',
      borderRadius: 0,
      borderRadiusApplication: "end",
      dataLabels: {
        position: 'top', // top, center, bottom,
      },
      // colors: {
      //   ranges: [{
      //     color: '#E2324F'
      //   }]
      // },
    }
  },
  colors: ["#C0504D", "#E6E9F2", "#E6E9F2", "#E6E9F2", "#E6E9F2", "#E6E9F2", "#E6E9F2", "#E6E9F2"],
  tooltip: {
    shared : false,
    intersect: false,
    style: {
      fontSize: '0.68rem',
      fontFamily: 'Century Gothic,sans-serif'
    },
          y: {
              formatter: formatNumber
          }
  },
  states: {
    hover: {
      filter: {
        type: 'darken',
        value: 1
      }
    }
  },
  grid: {
    show: false
  },
  dataLabels: {
    enabled: true,
    formatter: formatNumber,
    offsetY: 7,
    offsetX: 20,
    style: {
        fontSize: '0.7rem',
        fontWeight: 20,
        colors: ["#4B5563"]
    }
  },
  legend: {
    show: false
  },
  xaxis: {
    categories: categories,
    floating: false,
    labels: {
      show: false
    },
    axisBorder: {
      show: false
    },
    axisTicks: {
      show: false
    },
  },
  yaxis: {
    show: true
  },
  fill: {
    opacity: 1
  },
  
};

}



// function for suspicious pie chart
export function getPieChartOptions(displayVal, categories, description) {

    return {
      colors: ["#16BDCA", "#FDBA8C"],
      chart: {
        //height: 150,
        width: "100%",
        type: "donut",
      },
      stroke: {
        colors: ["transparent"],
        lineCap: "",
      },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              name: {
                show: true,
                fontFamily: "Inter, sans-serif",
                offsetY: 20,
              },
              total: {
                showAlways: false,
                show: true,
                label: description,
                fontFamily: "Inter, sans-serif",
                color:"#FDBA8C",
                //fontSize: '14px',
                formatter: function formatNumber() {
                  return (displayVal*100).toFixed(2) + '%';
                }
              },
              value: {
                show: true,
                fontFamily: "Inter, sans-serif",
                offsetY: -20,
                formatter: function formatNumber() {
                  return displayVal + '%';
                }
              },
            },
            size: "85%",
          },
        },
      },
      grid: {
        padding: {
          top: -2,
        },
      },
      labels: categories,
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: false
      },
      yaxis: {
        labels: {
          
        },
      },
      xaxis: {
        labels: {
          
        },
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
      },
	};

  }


  //function for trend line chart
  export function getLineChartOptions (xaxisArr) {
    let mainChartColors = {
      borderColor: '#F3F4F6',
      labelColor: '#6B7280',
      opacityFrom: 0.45,
      opacityTo: 0,
    }

  return {
    chart: {
      type: 'area',
      fontFamily: 'Inter, sans-serif',
      foreColor: mainChartColors.labelColor,
      toolbar: {
        show: false
      }
    },
    fill: {
      type: 'gradient',
      gradient: {
        enabled: true,
        opacityFrom: mainChartColors.opacityFrom,
        opacityTo: mainChartColors.opacityTo
      }
    },
    dataLabels: {
      enabled: false
    },
    tooltip: {
      style: {
        fontSize: '14px',
        fontFamily: 'Inter, sans-serif',
      },
    },
    grid: {
      show: true,
      borderColor: mainChartColors.borderColor,
      strokeDashArray: 1,
      padding: {
        left: 35,
        bottom: 15
      }
    },
    markers: {
      size: 5,
      strokeColors: '#ffffff',
      hover: {
        size: undefined,
        sizeOffset: 3
      }
    },
    xaxis: {
      categories: xaxisArr,
      labels: {
        style: {
          colors: [mainChartColors.labelColor],
          fontSize: '14px',
          fontWeight: 500,
        },
      },
      axisBorder: {
        color: mainChartColors.borderColor,
      },
      axisTicks: {
        color: mainChartColors.borderColor,
      },
      crosshairs: {
        show: true,
        position: 'back',
        stroke: {
          color: mainChartColors.borderColor,
          width: 1,
          dashArray: 10,
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: [mainChartColors.labelColor],
          fontSize: '14px',
          fontWeight: 500,
        },
        formatter: function formatNumber(value) {
          const options = {
            notation: 'compact',
            compactDisplay: 'short'
          };
        
          return value.toLocaleString('en-US', options);
        }
      
      },
    },
    legend: {
      fontSize: '14px',
      fontWeight: 500,
      fontFamily: 'Inter, sans-serif',
      position: "top",
      labels: {
        colors: [mainChartColors.labelColor]
      },
      itemMargin: {
        horizontal: 10
      }
    },
    
  };
  }