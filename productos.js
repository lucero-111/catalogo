const productos = [
  {
    "nombre": "Anzuelo Red Fish 92611 N°1/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 80,
    "precioCaja": 4500,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°2/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 90,
    "precioCaja": 5000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 6000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 120,
    "precioCaja": 7000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°5/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 150,
    "precioCaja": 8500,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°6/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 170,
    "precioCaja": 10000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°7/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 200,
    "precioCaja": 12000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°8/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 250,
    "precioCaja": 16000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°9/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 300,
    "precioCaja": 20000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Red Fish 92611 N°10/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 400,
    "precioCaja": 23000,
    "unidadesCaja": 100
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°1/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 110,
    "precioCaja": 6000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°2/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 130,
    "precioCaja": 7000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 150,
    "precioCaja": 8000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 180,
    "precioCaja": 9000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°5/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 200,
    "precioCaja": 11000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°6/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 250,
    "precioCaja": 12000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°7/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 300,
    "precioCaja": 18000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°8/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 400,
    "precioCaja": 22000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°9/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 500,
    "precioCaja": 28000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°10/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 600,
    "precioCaja": 34000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°1",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 6500
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°3",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 6000
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°5",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 5500
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°7",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 5500
  },
  {
    "nombre": "Anzuelo Biguá 92611 N°10",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 5000
  },
  {
    "nombre": "Anzuelo Biguá 3191 N°18 mojarrero",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 6000
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°1/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 120,
    "precioCaja": 6500
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 140,
    "precioCaja": 7500
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 160,
    "precioCaja": 8500
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°8/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 500,
    "precioCaja": 28000
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°9/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 700,
    "precioCaja": 33000
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°10/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 1000,
    "precioCaja": 41000
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°1",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 120,
    "precioCaja": 6000
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°3",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 5500
  },
  {
    "nombre": "Anzuelo Biguá 92641 N°5",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 5000
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°7",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 11000
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°6",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 14000
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°3",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 800,
    "precioCaja": 32000
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°1",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 1200,
    "precioCaja": 73000
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°11",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 120,
    "precioCaja": 6500
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°12",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 120,
    "precioCaja": 6000
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°13",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 5500
  },
  {
    "nombre": "Anzuelo Biguá 2320 N°15",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 5000
  },
  {
    "nombre": "Anzuelo Biguá 2330 N°8",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 180,
    "precioCaja": 9500
  },
  {
    "nombre": "Anzuelo Biguá 2330 N°7",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 200,
    "precioCaja": 11500
  },
  {
    "nombre": "Anzuelo Biguá 1024 Maruseigo N°2",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 150,
    "precioCaja": 7500
  },
  {
    "nombre": "Anzuelo Biguá 1024 Maruseigo N°4",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 150,
    "precioCaja": 7000
  },
  {
    "nombre": "Anzuelo Biguá 1024 Maruseigo N°6",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 150,
    "precioCaja": 6500
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°1/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 180,
    "precioCaja": 9700
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°2/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 200,
    "precioCaja": 12000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 250,
    "precioCaja": 14000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 300,
    "precioCaja": 15500
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°5/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 350,
    "precioCaja": 18000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°6/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 400,
    "precioCaja": 22000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°7/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 500,
    "precioCaja": 27000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°8/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 600,
    "precioCaja": 34000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°9/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 800,
    "precioCaja": 44000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°10/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 1000,
    "precioCaja": 50000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°1",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 150,
    "precioCaja": 8500
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°3",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 120,
    "precioCaja": 7000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°5",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 6500
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°7",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 6000
  },
  {
    "nombre": "Anzuelo Mystix 92611 N°10",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 100,
    "precioCaja": 6000
  },
  {
    "nombre": "Anzuelo Mystix 92641 N°3",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 140,
    "precioCaja": 10000
  },
  {
    "nombre": "Anzuelo Xfish 92611 N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 7500
  },
  {
    "nombre": "Anzuelo Xfish 92611 N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 8500
  },
  {
    "nombre": "Anzuelo Xfish X10121 Mustad Kaiju N°2/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 400,
    "precioCaja": 20000
  },
  {
    "nombre": "Anzuelo Xfish X10121 Mustad Kaiju N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 500,
    "precioCaja": 25000
  },
  {
    "nombre": "Anzuelo Xfish X10121 Mustad Kaiju N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 600,
    "precioCaja": 32000
  },
  {
    "nombre": "Anzuelo Xfish X10121 Mustad Kaiju N°5/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 800,
    "precioCaja": 45000
  },
  {
    "nombre": "Anzuelo Xfish X12882 Fly B225 N°1/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 120,
    "precioCaja": 6500
  },
  {
    "nombre": "Anzuelo Xfish X12882 Fly B225 N°2/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 150,
    "precioCaja": 7000
  },
  {
    "nombre": "Anzuelo Xfish X12882 Fly B225 N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 200,
    "precioCaja": 8000
  },
  {
    "nombre": "Anzuelo Surfish 92611 N°2/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 8000
  },
  {
    "nombre": "Anzuelo Surfish 92611 N°3/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 9000
  },
  {
    "nombre": "Anzuelo Surfish 92611 N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 10500
  },
  {
    "nombre": "Anzuelo Surfish 92611 N°5/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 12000
  },
  {
    "nombre": "Anzuelo Bando 92611 N°5/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precio": 180,
    "precioCaja": 9000
  },
  {
    "nombre": "Anzuelo Marine Sports 1971N N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 14000
  },
  {
    "nombre": "Anzuelo Ottoni 4330 N°4/0",
    "categoria": "PESCA",
    "subcategoria": "anzuelos",
    "precioCaja": 7500
  },
  {
    "nombre": "Caña maciza 1,20 m 1 tramo",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 15000
  },
  {
    "nombre": "Caña maciza 1,35 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 18000
  },
  {
    "nombre": "Caña maciza 1,65 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 20000
  },
  {
    "nombre": "Caña maciza 1,80 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 25000
  },
  {
    "nombre": "Caña maciza 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 30000
  },
  {
    "nombre": "Caña maciza 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 35000
  },
  {
    "nombre": "Caña maciza 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 40000
  },
  {
    "nombre": "Caña maciza 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 50000
  },
  {
    "nombre": "Caña Xfish Zárate 1,80 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 35000
  },
  {
    "nombre": "Caña Xfish Zárate 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 40000
  },
  {
    "nombre": "Caña Xfish Zárate 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 45000
  },
  {
    "nombre": "Caña Xfish Zárate 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 50000
  },
  {
    "nombre": "Caña Xfish Zárate 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 60000
  },
  {
    "nombre": "Caña Xfish Variada 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 75000
  },
  {
    "nombre": "Caña Surfish Tempest 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 45000
  },
  {
    "nombre": "Caña Surfish Tempest 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 50000
  },
  {
    "nombre": "Caña Surfish Tempest 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 60000
  },
  {
    "nombre": "Caña Surfish Río Paraná 1,80 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 65000
  },
  {
    "nombre": "Caña Surfish Río Paraná 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 80000
  },
  {
    "nombre": "Caña Surfish Río Paraná 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 90000
  },
  {
    "nombre": "Caña Surfish Río Paraná 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 90000
  },
  {
    "nombre": "Caña Surfish Attractive 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 85000
  },
  {
    "nombre": "Caña Surfish Attractive 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 95000
  },
  {
    "nombre": "Caña Surfish Attractive 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 105000
  },
  {
    "nombre": "Caña Surfish Río Salvaje 2,10 m 3 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 50000
  },
  {
    "nombre": "Caña Surfish Río Salvaje 2,40 m 3 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 55000
  },
  {
    "nombre": "Caña Surfish Río Salvaje 2,70 m 3 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 60000
  },
  {
    "nombre": "Caña Surfish Río Salvaje 3,00 m 3 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 70000
  },
  {
    "nombre": "Caña Surfish Thunder 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 50000
  },
  {
    "nombre": "Caña Surfish Thunder 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 60000
  },
  {
    "nombre": "Caña Surfish Thunder 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 65000
  },
  {
    "nombre": "Caña Xfish Surubí 1,95 m 2 tramos 30-50 lb",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 70000
  },
  {
    "nombre": "Caña Xfish Surubí 2,10 m 2 tramos 30-50 lb",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 75000
  },
  {
    "nombre": "Caña Biguá Pioneer 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 55000
  },
  {
    "nombre": "Caña Biguá Pioneer 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 60000
  },
  {
    "nombre": "Caña Biguá Pioneer 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 65000
  },
  {
    "nombre": "Caña Biguá Energy 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 60000
  },
  {
    "nombre": "Caña Biguá Energy 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 63000
  },
  {
    "nombre": "Caña Biguá Energy 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 70000
  },
  {
    "nombre": "Caña Biguá Extreme 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 65000
  },
  {
    "nombre": "Caña Biguá Extreme 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 70000
  },
  {
    "nombre": "Caña Biguá Extreme 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 75000
  },
  {
    "nombre": "Caña Surfish Cafayate 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 85000
  },
  {
    "nombre": "Caña Surfish Cafayate 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 95000
  },
  {
    "nombre": "Caña Surfish Cafayate 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 105000
  },
  {
    "nombre": "Caña Surfish Cafayate 3,00 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 120000
  },
  {
    "nombre": "Caña Silstar Rooster 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 80000
  },
  {
    "nombre": "Caña Silstar Rooster 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 85000
  },
  {
    "nombre": "Caña Silstar Rooster 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 95000
  },
  {
    "nombre": "Caña Xfish Strong 2,44 m 2 tramos 20-50 lb",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 90000
  },
  {
    "nombre": "Caña Xfish Strong 2,71 m 2 tramos 20-50 lb",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 95000
  },
  {
    "nombre": "Caña Xfish Platinum 1,80 m 2 tramos 15-30 lb",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 40000
  },
  {
    "nombre": "Cañita mojarrera completa",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 4000
  },
  {
    "nombre": "Caña Red Fish maciza mojarrera 1,35 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 18000
  },
  {
    "nombre": "Caña Red Fish Jagüel 1,80 m 2 tramos 7-14 lb bait",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 40000
  },
  {
    "nombre": "Caña Xfish Champion 2,40 m 2 tramos 30-60 lb",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 75000
  },
  {
    "nombre": "Caña Xfish Poseidón 2,40 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 65000
  },
  {
    "nombre": "Caña Xfish Poseidón 2,70 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 75000
  },
  {
    "nombre": "Caña Surfish Paranacito 1,80 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 40000
  },
  {
    "nombre": "Caña Surfish Paranacito 2,10 m 2 tramos",
    "categoria": "PESCA",
    "subcategoria": "cañas",
    "precio": 45000
  },
  {
    "nombre": "Reel rotativo Surfish BMG606 Black (derecho)",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 120000
  },
  {
    "nombre": "Reel rotativo Surfish BMG606 Red (derecho)",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 120000
  },
  {
    "nombre": "Reel rotativo Surfish Tiger 500",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 130000
  },
  {
    "nombre": "Reel rotativo Surfish Tiger 600",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 140000
  },
  {
    "nombre": "Reel rotativo Shakespeare Firebird 20 lb",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 90000
  },
  {
    "nombre": "Reel rotativo Marine Caster Evo 400",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 130000
  },
  {
    "nombre": "Reel rotativo Ecooda Tiro Caster EX ETC50 6R",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 180000
  },
  {
    "nombre": "Reel rotativo Ecooda Tiro Caster EX ETC40 6R",
    "categoria": "PESCA",
    "subcategoria": "reels",
    "precio": 170000
  },
  {
    "nombre": "Boya Tergopol 40",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 1000
  },
  {
    "nombre": "Boya Tergopol 50",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 1500
  },
  {
    "nombre": "Boya Tergopol 60",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 2000
  },
  {
    "nombre": "Boya Tergopol 70",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 2500
  },
  {
    "nombre": "Boya Tergopol 80",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 3000
  },
  {
    "nombre": "Boya mojarrera",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 300
  },
  {
    "nombre": "Posa caña 35 cm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 4000
  },
  {
    "nombre": "Posa caña 45 cm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 4500
  },
  {
    "nombre": "Posa caña Red Fish 35 cm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 5500
  },
  {
    "nombre": "Posa caña Red Fish 45 cm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 7000
  },
  {
    "nombre": "Posa caña reforzado",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 10000
  },
  {
    "nombre": "Funda para caña Fishman 120",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 6500
  },
  {
    "nombre": "Funda para caña Fishman 140",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 7000
  },
  {
    "nombre": "Funda para caña Fishman 160",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 7500
  },
  {
    "nombre": "Funda para caña Fishman 180",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 8000
  },
  {
    "nombre": "Línea mojarrera armada",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 2000
  },
  {
    "nombre": "Soga 2 mm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 300
  },
  {
    "nombre": "Soga 3 mm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 400
  },
  {
    "nombre": "Soga 4 mm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 500
  },
  {
    "nombre": "Soga 5 mm",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 600
  },
  {
    "nombre": "Campanita plateada con goma F17140",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 8000
  },
  {
    "nombre": "Campanita dorada con goma W17",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 2000
  },
  {
    "nombre": "Campanita plateada con broche LF11335",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 4000
  },
  {
    "nombre": "Cencerro cascabel con luz tipo broche",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 4000
  },
  {
    "nombre": "Cencerro cascabel tipo broche",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 3000
  },
  {
    "nombre": "Cencerro cascabel gancho con rosca",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 3000
  },
  {
    "nombre": "Red mojarrera de hilo 2,40 m Red Fish",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 10000
  },
  {
    "nombre": "Red mojarrera de tanza 2,40 m Red Fish",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 65000
  },
  {
    "nombre": "Cuello de pesca Xfish",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 4000
  },
  {
    "nombre": "Pinza abre anillos mango anatómico rojo y negro OCT-126",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 18000
  },
  {
    "nombre": "Pinza abre anillos mango anatómico rojo y negro larga OCT-127",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 25000
  },
  {
    "nombre": "Pinza abre anillos negro y plateado FT-5",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 15000
  },
  {
    "nombre": "Pinza abre anillos anatómica larga PLC 24 cm X41-9",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 28000
  },
  {
    "nombre": "Manija para reel frontal Red Fish / Surfish 50/60",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 10000
  },
  {
    "nombre": "Manija para reel frontal Surfish 70/80",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 12000
  },
  {
    "nombre": "Manija para reel frontal Red Fish plateada 5000",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 6000
  },
  {
    "nombre": "Manija para reel frontal Red Fish plateada 6000",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 7000
  },
  {
    "nombre": "Manija para reel frontal Red Fish plateada 8000",
    "categoria": "PESCA",
    "subcategoria": "accesorios",
    "precio": 8000
  },
  {
    "nombre": "Gavetero L106 6 divisiones (21x12x5 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 4000
  },
  {
    "nombre": "Caja Kasse 13\" tapa baja (32,7x16x15 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 16000
  },
  {
    "nombre": "Caja Kasse 13\" tapa alta (32,7x16x18 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 18000
  },
  {
    "nombre": "Caja Kasse 16,5\" tapa baja (42,3x18,5x18 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 25000
  },
  {
    "nombre": "Caja Kasse 16,5\" con gaveteros (42,3x18,5x18 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 45000
  },
  {
    "nombre": "Gavetero Kasse divisiones removibles (27x15,8x5,5 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 13000
  },
  {
    "nombre": "Gavetero Kasse 8 divisiones removibles (24x17,5x5,5 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 25000
  },
  {
    "nombre": "Gavetero Kasse 11 divisiones removibles (27,5x15x5 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 12000
  },
  {
    "nombre": "Gavetero Kasse 11 divisiones removibles (18,7x11,7x4 cm)",
    "categoria": "PESCA",
    "subcategoria": "cajas",
    "precio": 10000
  },
  {
    "nombre": "Cartucho gas butano 227 g Biguá",
    "categoria": "CAMPING",
    "subcategoria": "fuego y gas",
    "precio": 5000
  },
  {
    "nombre": "Pedernal iniciador de fuego 7,5 cm F001",
    "categoria": "CAMPING",
    "subcategoria": "fuego y gas",
    "precio": 10000
  },
  {
    "nombre": "Pedernal iniciador de fuego 12 cm F008",
    "categoria": "CAMPING",
    "subcategoria": "fuego y gas",
    "precio": 20000
  },
  {
    "nombre": "Encendedor a bencina plateado",
    "categoria": "CAMPING",
    "subcategoria": "fuego y gas",
    "precio": 5000
  },
  {
    "nombre": "Mochila Red Fish B01 (34x45)",
    "categoria": "CAMPING",
    "subcategoria": "mochilas",
    "precio": 55000
  },
  {
    "nombre": "Mochila Red Fish 9030 (46x62)",
    "categoria": "CAMPING",
    "subcategoria": "mochilas",
    "precio": 70000
  },
  {
    "nombre": "Balín Apolo Slug 5,5 mm (.22) 18 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12000
  },
  {
    "nombre": "Balín Apolo Slug 5,5 mm (.22) 21 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 16000
  },
  {
    "nombre": "Balín Apolo Slug 5,5 mm (.22) 25 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 17000
  },
  {
    "nombre": "Balín Apolo Slug 5,5 mm (.22) 28 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 18000
  },
  {
    "nombre": "Balín Apolo Slug HP 5,5 mm (.22) 32 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 17500
  },
  {
    "nombre": "Balín Apolo Slug Star 5,5 mm (.22) 21 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 14500
  },
  {
    "nombre": "Balín Apolo Slug 6,35 mm (.25) 33 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 18000
  },
  {
    "nombre": "Balín Apolo Slug 6,35 mm (.25) 40 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 19000
  },
  {
    "nombre": "Balín Apolo Slug 7,62 mm (.30) 60 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 19000
  },
  {
    "nombre": "Balín Apolo Slug 9 mm (.35) 100 gr x80",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 22000
  },
  {
    "nombre": "Balín Apolo Slug 9 mm (.35) 75 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 25000
  },
  {
    "nombre": "Balín Apolo Domed 5,5 mm (.22) 16 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Domed 5,5 mm (.22) 18 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Domed 6,35 mm (.25) 25 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 14500
  },
  {
    "nombre": "Balín Apolo Domed 6,35 mm (.25) 33 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 18000
  },
  {
    "nombre": "Balín Apolo Air Boss Domed FT 5,5 mm (.22) 18 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 17000
  },
  {
    "nombre": "Balín Apolo Air Boss Domed FT 6,35 mm (.25) 25 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 18000
  },
  {
    "nombre": "Balín Apolo Air Boss Domed FT 6,35 mm (.25) 33 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 23000
  },
  {
    "nombre": "Balín Apolo Air Boss Domed FT 7,62 mm (.30) 49 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 22000
  },
  {
    "nombre": "Balín Apolo Air Boss Domed FT 9 mm (.35) 82 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 27000
  },
  {
    "nombre": "Balín Apolo Puncher 6,35 mm (.25) 37 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 17000
  },
  {
    "nombre": "Balín Apolo Magnum 5,5 mm (.22) 15,4 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Magnum 4,5 mm (.177) 0,6 g x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 8000
  },
  {
    "nombre": "Balín Apolo Arrow 5,5 mm (.22) 16 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Arrow cobreado 5,5 mm (.22) 16 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 20000
  },
  {
    "nombre": "Balín Apolo Champion 5,5 mm (.22) 17 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Esférico 5,5 mm (.22) 15,4 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Esférico 5,5 mm (.22) 15,4 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 3500
  },
  {
    "nombre": "Balín Apolo Esférico 4,5 mm (.177) 9 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 3000
  },
  {
    "nombre": "Balín Apolo Domed Hollow 5,5 mm (.22) 14,6 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Hunter 5,5 mm (.22) 18,5 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 16500
  },
  {
    "nombre": "Balín Apolo Jumbo 5,5 mm (.22) 22 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 14500
  },
  {
    "nombre": "Balín Apolo Hollow Point 5,5 mm (.22) 18 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12000
  },
  {
    "nombre": "Balín Apolo Monster 5,5 mm (.22) 26 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 14000
  },
  {
    "nombre": "Balín Apolo Pointed 5,5 mm (.22) 18 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 12500
  },
  {
    "nombre": "Balín Apolo Destroyer Point 5,5 mm (.22) 28 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 9000
  },
  {
    "nombre": "Balín Apolo Copita 5,5 mm (.22) 12 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 3500
  },
  {
    "nombre": "Balín Apolo Copita 4,5 mm (.177) 6 gr x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 3000
  },
  {
    "nombre": "Balín Apolo Predator 5,5 mm (.22) 21 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 14000
  },
  {
    "nombre": "Balín Gamo Hunter 5,5 mm (.22) 15,42 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 18000
  },
  {
    "nombre": "Balín Gamo Hunter 6,35 mm (.25) 21,76 gr x200",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 18000
  },
  {
    "nombre": "Balín Gamo Pro Magnum 5,5 mm (.22) 15,42 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 16000
  },
  {
    "nombre": "Balín Gamo Pro Magnum 6,35 mm (.25) 21,91 gr x175",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 24500
  },
  {
    "nombre": "Balín Fox Max Speed 5,5 mm (.22) 15,4 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 10000
  },
  {
    "nombre": "Balín Biguá punta 5,5 mm (.22) x100",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 3500
  },
  {
    "nombre": "Balín Biguá punta 5,5 mm (.22) x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 7000
  },
  {
    "nombre": "Balín Biguá Pointed 5,5 mm (.22) 18 gr x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 11000
  },
  {
    "nombre": "Balín Biguá Magnum 5,5 mm (.22) 15,4 gr x300",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 11000
  },
  {
    "nombre": "Balín Orbea Tradicional 5,5 mm (.22) 0,75 g x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 6000
  },
  {
    "nombre": "Balín Orbea Torpedo 5,5 mm (.22) 1,20 g x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 10000
  },
  {
    "nombre": "Balín Orbea Mosquito 5,5 mm (.22) 1,09 g x250",
    "categoria": "CAZA",
    "subcategoria": "balines",
    "precio": 10000
  }
];
