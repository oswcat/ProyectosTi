
import React, { useEffect, useRef } from 'react';

// To prevent TypeScript errors for Highcharts library loaded from a script tag
declare global {
    interface Window {
        Highcharts: any;
    }
}

/**
 * LISTA DE ESTADOS Y SUS CÓDIGOS PARA HIGHCHARTS
 * ----------------------------------------------------
 * Aguascalientes:     mx-ag | Jalisco:          mx-ja | San Luis Potosí:  mx-sl
 * Baja California:    mx-bc | México:           mx-mx | Sinaloa:          mx-si
 * Baja California S.: mx-bs | Michoacán:        mx-mi | Sonora:           mx-so
 * Campeche:           mx-cm | Morelos:          mx-mo | Tabasco:          mx-tb
 * Coahuila:           mx-co | Nayarit:          mx-na | Tamaulipas:       mx-tm
 * Colima:             mx-cl | Nuevo León:       mx-nl | Tlaxcala:         mx-tl
 * Chiapas:            mx-cs | Oaxaca:           mx-oa | Veracruz:         mx-ve
 * Chihuahua:          mx-ch | Puebla:           mx-pu | Yucatán:          mx-yu
 * Ciudad de México:   mx-df | Querétaro:        mx-qt | Zacatecas:        mx-za
 * Durango:            mx-dg | Quintana Roo:     mx-qr |
 * Guanajuato:         mx-gj |
 * Guerrero:           mx-gr |
 * Hidalgo:            mx-hg |
 * ----------------------------------------------------
 */

const COVERED_STATE_KEYS = ['mx-df', 'mx-mx', 'mx-sl', 'mx-qt'];

const ADJACENCY_MAP: { [key: string]: string[] } = {
    'mx-ag': ['mx-za', 'mx-ja', 'mx-sl'],
    'mx-bc': ['mx-so'],
    'mx-bs': ['mx-si', 'mx-so'],
    'mx-cm': ['mx-yu', 'mx-qr', 'mx-tb'],
    'mx-co': ['mx-ch', 'mx-nl', 'mx-za', 'mx-dg'],
    'mx-cl': ['mx-ja', 'mx-mi'],
    'mx-cs': ['mx-oa', 'mx-ve', 'mx-tb'],
    'mx-ch': ['mx-so', 'mx-si', 'mx-dg', 'mx-co'],
    'mx-df': ['mx-mx'],
    'mx-dg': ['mx-ch', 'mx-co', 'mx-za', 'mx-na', 'mx-si'],
    'mx-gj': ['mx-za', 'mx-sl', 'mx-qt', 'mx-mi', 'mx-ja'],
    'mx-gr': ['mx-mi', 'mx-mx', 'mx-mo', 'mx-pu', 'mx-oa'],
    'mx-hg': ['mx-sl', 'mx-ve', 'mx-pu', 'mx-tl', 'mx-mx', 'mx-qt'],
    'mx-ja': ['mx-na', 'mx-za', 'mx-ag', 'mx-gj', 'mx-mi', 'mx-cl'],
    'mx-mx': ['mx-mi', 'mx-gj', 'mx-qt', 'mx-hg', 'mx-tl', 'mx-pu', 'mx-mo', 'mx-gr'],
    'mx-mi': ['mx-cl', 'mx-ja', 'mx-gj', 'mx-qt', 'mx-mx', 'mx-gr'],
    'mx-mo': ['mx-mx', 'mx-gr', 'mx-pu'],
    'mx-na': ['mx-si', 'mx-dg', 'mx-za', 'mx-ja'],
    'mx-nl': ['mx-co', 'mx-tm', 'mx-sl', 'mx-za'],
    'mx-oa': ['mx-gr', 'mx-pu', 'mx-ve', 'mx-cs'],
    'mx-pu': ['mx-ve', 'mx-hg', 'mx-tl', 'mx-mx', 'mx-mo', 'mx-gr', 'mx-oa'],
    'mx-qt': ['mx-sl', 'mx-gj', 'mx-mi', 'mx-mx', 'mx-hg'],
    'mx-qr': ['mx-yu', 'mx-cm'],
    'mx-sl': ['mx-za', 'mx-dg', 'mx-co', 'mx-nl', 'mx-tm', 'mx-ve', 'mx-hg', 'mx-qt', 'mx-gj', 'mx-ag'],
    'mx-si': ['mx-so', 'mx-ch', 'mx-dg', 'mx-na'],
    'mx-so': ['mx-bc', 'mx-ch', 'mx-si'],
    'mx-tb': ['mx-ve', 'mx-cs', 'mx-cm'],
    'mx-tm': ['mx-nl', 'mx-sl', 'mx-ve'],
    'mx-tl': ['mx-hg', 'mx-pu', 'mx-mx'],
    'mx-ve': ['mx-tm', 'mx-sl', 'mx-hg', 'mx-pu', 'mx-oa', 'mx-cs', 'mx-tb'],
    'mx-yu': ['mx-cm', 'mx-qr'],
    'mx-za': ['mx-dg', 'mx-co', 'mx-nl', 'mx-sl', 'mx-gj', 'mx-ag', 'mx-ja', 'mx-na']
};

const CoverageMap: React.FC = () => {
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<any | null>(null);

  useEffect(() => {
    if (!window.Highcharts) {
      console.error("Highcharts library is not loaded.");
      return;
    }

    const initializeChart = async () => {
      if (!chartContainerRef.current) return;

      try {
        const topology = await fetch(
          'https://code.highcharts.com/mapdata/countries/mx/mx-all.topo.json'
        ).then(response => response.json());

        const coveredSet = new Set(COVERED_STATE_KEYS);
        const adjacentStateKeys = new Set<string>();

        COVERED_STATE_KEYS.forEach(stateKey => {
            const neighbors = ADJACENCY_MAP[stateKey] || [];
            neighbors.forEach(neighbor => {
                if (!coveredSet.has(neighbor)) {
                    adjacentStateKeys.add(neighbor);
                }
            });
        });

        const data = topology.objects.default.geometries.map((g: any) => {
          const key = g.properties['hc-key'];
          let value = 0; // Otros estados
          if (coveredSet.has(key)) {
            value = 1; // Cobertura Principal
          } else if (adjacentStateKeys.has(key)) {
            value = 3; // Posible Zona de Trabajo
          }
          return { 'hc-key': key, value };
        });

        chartRef.current = window.Highcharts.mapChart(chartContainerRef.current, {
          chart: { map: topology, backgroundColor: 'transparent' },
          title: { text: null },
          subtitle: { text: null },
          credits: { enabled: false },
          mapNavigation: { enabled: true, buttonOptions: { verticalAlign: 'bottom' } },
          colorAxis: {
            dataClasses: [
              { from: 0, to: 0, color: '#E5E7EB', name: 'Otros Estados' },
              { from: 1, to: 1, color: '#FF6A00', name: 'Cobertura Principal' },
              { from: 2, to: 2, color: '#EF4444', name: 'Interés Registrado' },
              { from: 3, to: 3, color: '#A5D8FF', name: 'Posible Zona de Trabajo' }
            ]
          },
          legend: {
            enabled: true,
            layout: 'horizontal',
            align: 'center',
            verticalAlign: 'bottom',
            itemStyle: { fontWeight: 'normal', fontSize: '12px', color: '#7A7A7A' },
            itemHoverStyle: { color: '#1A1A1A' },
            symbolHeight: 12,
            symbolWidth: 12,
            symbolRadius: 2
          },
          tooltip: {
            enabled: true,
            pointFormat: '{point.name}',
            backgroundColor: 'rgba(26, 26, 26, 0.85)',
            style: { color: '#FFFFFF' }
          },
          plotOptions: {
            series: {
              point: {
                events: {
                  click: function() {
                    // @ts-ignore
                    if (this.value === 0 || this.value === 3) {
                      // @ts-ignore
                      this.update({ value: 2 });
                    }
                  }
                }
              }
            }
          },
          series: [{
            data: data,
            name: 'Cobertura',
            cursor: 'pointer',
            states: { hover: { brightness: -0.2 } },
            dataLabels: { enabled: false }
          }]
        });
      } catch (error) {
        console.error("Error fetching or initializing map:", error);
        if(chartContainerRef.current) {
            chartContainerRef.current.innerHTML = '<p class="text-center text-text-tertiary">No se pudo cargar el mapa.</p>';
        }
      }
    };

    initializeChart();
    
    return () => {
        if (chartRef.current) {
            chartRef.current.destroy();
            chartRef.current = null;
        }
    };
  }, []);

  return <div ref={chartContainerRef} className="w-full h-full" />;
};

export default CoverageMap;
