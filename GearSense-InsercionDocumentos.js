db.Empresa.insertMany([
  {
    _id: 1,
    Emp_Nombre: "Textiles Nuevo Horizonte",
    Emp_Ruc: "20000001001",
    Emp_Estado: "Inactivo",
    Plantas: []
  },
  {
    _id: 2,
    Emp_Nombre: "Textiles Valle Claro",
    Emp_Ruc: "20990001001",
    Emp_Estado: "Activo",
    Plantas: [
      {
        Pla_Id: 1,
        Pla_Nombre: "GS Textil Ate",
        Pla_Direccion: "Av. Hilanderia 120",
        Pla_Estado: "Activo"
      },
      {
        Pla_Id: 2,
        Pla_Nombre: "GS Textil Lurin",
        Pla_Direccion: "Jr. Telar 240",
        Pla_Estado: "Activo"
      }
    ]
  },
  {
    _id: 3,
    Emp_Nombre: "Envases Costa Azul",
    Emp_Ruc: "20990001002",
    Emp_Estado: "Activo",
    Plantas: [
      {
        Pla_Id: 3,
        Pla_Nombre: "GS Envases Callao",
        Pla_Direccion: "Av. Moldeo 315",
        Pla_Estado: "Activo"
      }
    ]
  },
  {
    _id: 4,
    Emp_Nombre: "Manufacturas Sierra Nueva",
    Emp_Ruc: "20990001003",
    Emp_Estado: "Inactivo",
    Plantas: [
      {
        Pla_Id: 4,
        Pla_Nombre: "GS Envases Ventanilla",
        Pla_Direccion: "Jr. Empaque 460",
        Pla_Estado: "Inactivo"
      }
    ]
  }
]);

db.Planta.insertMany([
  {
    _id: 1,
    Pla_Nombre: "GS Textil Ate",
    Pla_Direccion: "Av. Hilanderia 120",
    Pla_Distrito: "Ate",
    Pla_Estado: "Activo",
    Emp_Id: 2
  },
  {
    _id: 2,
    Pla_Nombre: "GS Textil Lurin",
    Pla_Direccion: "Jr. Telar 240",
    Pla_Distrito: "Lurin",
    Pla_Estado: "Activo",
    Emp_Id: 2
  },
  {
    _id: 3,
    Pla_Nombre: "GS Envases Callao",
    Pla_Direccion: "Av. Moldeo 315",
    Pla_Distrito: "Callao",
    Pla_Estado: "Activo",
    Emp_Id: 3
  },
  {
    _id: 4,
    Pla_Nombre: "GS Envases Ventanilla",
    Pla_Direccion: "Jr. Empaque 460",
    Pla_Distrito: "Ventanilla",
    Pla_Estado: "Inactivo",
    Emp_Id: 4
  }
]);

db.Proceso.insertMany([
  {
    _id: 1,
    Prc_Nombre: "Hilatura Ate",
    Pla_Id: 1
  },
  {
    _id: 2,
    Prc_Nombre: "Tejeduria Ate",
    Pla_Id: 1
  },
  {
    _id: 3,
    Prc_Nombre: "Acabado Ate",
    Pla_Id: 1
  },
  {
    _id: 4,
    Prc_Nombre: "Hilatura Lurin",
    Pla_Id: 2
  },
  {
    _id: 5,
    Prc_Nombre: "Tejeduria Lurin",
    Pla_Id: 2
  },
  {
    _id: 6,
    Prc_Nombre: "Moldeo Callao",
    Pla_Id: 3
  },
  {
    _id: 7,
    Prc_Nombre: "Envasado Callao",
    Pla_Id: 3
  }
]);

db.Maquina.insertMany([
  {
    _id: 1,
    Maq_Nombre: "Hiladora H1",
    Maq_Tipo: "Hiladora",
    Maq_Marca: "Texmaq",
    Maq_Modelo: "H200",
    Maq_NumeroSerie: "H001",
    Maq_FechaAdquisicion: ISODate("2020-01-15T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2020-02-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("150000"),
    Maq_ValorResidual: NumberDecimal("20000"),
    Maq_VidaUtilMeses: 120,
    Maq_EstadoOperativo: "OPERATIVA",
    Maq_Criticidad: "CRITICA",
    Prc_Id: 1,
    Puntos: [
      {
        Pun_Id: 1,
        Pun_Nombre: "H1 Motor principal"
      },
      {
        Pun_Id: 2,
        Pun_Nombre: "H1 Rodamiento"
      },
      {
        Pun_Id: 3,
        Pun_Nombre: "H1 Husillo"
      }
    ]
  },
  {
    _id: 2,
    Maq_Nombre: "Hiladora H2",
    Maq_Tipo: "Hiladora",
    Maq_Marca: "Texmaq",
    Maq_Modelo: "H200",
    Maq_NumeroSerie: "H002",
    Maq_FechaAdquisicion: ISODate("2022-05-10T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2022-06-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("165000"),
    Maq_ValorResidual: NumberDecimal("22000"),
    Maq_VidaUtilMeses: 120,
    Maq_EstadoOperativo: "EN_MANTENIMIENTO",
    Maq_Criticidad: "ALTA",
    Prc_Id: 1,
    Puntos: [
      {
        Pun_Id: 4,
        Pun_Nombre: "H2 Motor principal"
      },
      {
        Pun_Id: 5,
        Pun_Nombre: "H2 Rodamiento"
      }
    ]
  },
  {
    _id: 3,
    Maq_Nombre: "Telar T1",
    Maq_Tipo: "Telar",
    Maq_Marca: "Tejex",
    Maq_Modelo: "T100",
    Maq_NumeroSerie: "T001",
    Maq_FechaAdquisicion: ISODate("2019-03-12T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2019-04-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("95000"),
    Maq_ValorResidual: NumberDecimal("10000"),
    Maq_VidaUtilMeses: 96,
    Maq_EstadoOperativo: "OPERATIVA",
    Maq_Criticidad: "ALTA",
    Prc_Id: 2,
    Puntos: [
      {
        Pun_Id: 6,
        Pun_Nombre: "T1 Motor principal"
      },
      {
        Pun_Id: 7,
        Pun_Nombre: "T1 Mecanismo de tejido"
      }
    ]
  },
  {
    _id: 4,
    Maq_Nombre: "Telar T2",
    Maq_Tipo: "Telar",
    Maq_Marca: "Tejex",
    Maq_Modelo: "T100",
    Maq_NumeroSerie: "T002",
    Maq_FechaAdquisicion: ISODate("2021-08-20T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2021-09-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("105000"),
    Maq_ValorResidual: NumberDecimal("12000"),
    Maq_VidaUtilMeses: 96,
    Maq_EstadoOperativo: "DETENIDA",
    Maq_Criticidad: "MEDIA",
    Prc_Id: 2,
    Puntos: [
      {
        Pun_Id: 8,
        Pun_Nombre: "T2 Motor principal"
      },
      {
        Pun_Id: 9,
        Pun_Nombre: "T2 Mecanismo de tejido"
      }
    ]
  },
  {
    _id: 5,
    Maq_Nombre: "Secadora S1",
    Maq_Tipo: "Secadora",
    Maq_Marca: "Acabex",
    Maq_Modelo: "S50",
    Maq_NumeroSerie: "S001",
    Maq_FechaAdquisicion: ISODate("2018-02-10T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2018-03-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("70000"),
    Maq_ValorResidual: NumberDecimal("8000"),
    Maq_VidaUtilMeses: 96,
    Maq_EstadoOperativo: "OPERATIVA",
    Maq_Criticidad: "MEDIA",
    Prc_Id: 3,
    Puntos: [
      {
        Pun_Id: 10,
        Pun_Nombre: "S1 Motor del ventilador"
      },
      {
        Pun_Id: 11,
        Pun_Nombre: "S1 Camara de secado"
      }
    ]
  },
  {
    _id: 6,
    Maq_Nombre: "Hiladora H3",
    Maq_Tipo: "Hiladora",
    Maq_Marca: "Texmaq",
    Maq_Modelo: "H300",
    Maq_NumeroSerie: "H003",
    Maq_FechaAdquisicion: ISODate("2023-01-15T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2023-02-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("180000"),
    Maq_ValorResidual: NumberDecimal("25000"),
    Maq_VidaUtilMeses: 120,
    Maq_EstadoOperativo: "OPERATIVA",
    Maq_Criticidad: "CRITICA",
    Prc_Id: 4,
    Puntos: [
      {
        Pun_Id: 12,
        Pun_Nombre: "H3 Motor principal"
      },
      {
        Pun_Id: 13,
        Pun_Nombre: "H3 Husillo"
      }
    ]
  },
  {
    _id: 7,
    Maq_Nombre: "Telar T3",
    Maq_Tipo: "Telar",
    Maq_Marca: "Tejex",
    Maq_Modelo: "T200",
    Maq_NumeroSerie: "T003",
    Maq_FechaAdquisicion: ISODate("2020-06-15T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2020-07-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("115000"),
    Maq_ValorResidual: NumberDecimal("14000"),
    Maq_VidaUtilMeses: 108,
    Maq_EstadoOperativo: "OPERATIVA",
    Maq_Criticidad: "ALTA",
    Prc_Id: 5,
    Puntos: [
      {
        Pun_Id: 14,
        Pun_Nombre: "T3 Motor principal"
      }
    ]
  },
  {
    _id: 8,
    Maq_Nombre: "Moldeadora M1",
    Maq_Tipo: "Moldeadora",
    Maq_Marca: "Plastmaq",
    Maq_Modelo: "M100",
    Maq_NumeroSerie: "M001",
    Maq_FechaAdquisicion: ISODate("2021-04-12T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2021-05-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("210000"),
    Maq_ValorResidual: NumberDecimal("30000"),
    Maq_VidaUtilMeses: 120,
    Maq_EstadoOperativo: "OPERATIVA",
    Maq_Criticidad: "CRITICA",
    Prc_Id: 6,
    Puntos: [
      {
        Pun_Id: 15,
        Pun_Nombre: "M1 Unidad de inyeccion"
      },
      {
        Pun_Id: 16,
        Pun_Nombre: "M1 Sistema hidraulico"
      }
    ]
  },
  {
    _id: 9,
    Maq_Nombre: "Moldeadora M2",
    Maq_Tipo: "Moldeadora",
    Maq_Marca: "Plastmaq",
    Maq_Modelo: "M100",
    Maq_NumeroSerie: "M002",
    Maq_FechaAdquisicion: ISODate("2015-01-10T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2015-02-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("160000"),
    Maq_ValorResidual: NumberDecimal("15000"),
    Maq_VidaUtilMeses: 120,
    Maq_EstadoOperativo: "RETIRADA",
    Maq_Criticidad: "BAJA",
    Prc_Id: 6,
    Puntos: [
      {
        Pun_Id: 17,
        Pun_Nombre: "M2 Unidad de inyeccion"
      }
    ]
  },
  {
    _id: 10,
    Maq_Nombre: "Envasadora E1",
    Maq_Tipo: "Envasadora",
    Maq_Marca: "Packmaq",
    Maq_Modelo: "E80",
    Maq_NumeroSerie: "E001",
    Maq_FechaAdquisicion: ISODate("2022-09-15T00:00:00Z"),
    Maq_PuestaEnServicio: ISODate("2022-10-01T00:00:00Z"),
    Maq_CostoAdquisicion: NumberDecimal("125000"),
    Maq_ValorResidual: NumberDecimal("18000"),
    Maq_VidaUtilMeses: 108,
    Maq_EstadoOperativo: "OPERATIVA",
    Maq_Criticidad: "ALTA",
    Prc_Id: 7,
    Puntos: [
      {
        Pun_Id: 18,
        Pun_Nombre: "E1 Motor principal"
      },
      {
        Pun_Id: 19,
        Pun_Nombre: "E1 Sistema de llenado"
      }
    ]
  }
]);

db.PuntoEquipo.insertMany([
  {
    _id: 1,
    Pun_Nombre: "H1 Motor principal",
    Maq_Id: 1
  },
  {
    _id: 2,
    Pun_Nombre: "H1 Rodamiento",
    Maq_Id: 1
  },
  {
    _id: 3,
    Pun_Nombre: "H1 Husillo",
    Maq_Id: 1
  },
  {
    _id: 4,
    Pun_Nombre: "H2 Motor principal",
    Maq_Id: 2
  },
  {
    _id: 5,
    Pun_Nombre: "H2 Rodamiento",
    Maq_Id: 2
  },
  {
    _id: 6,
    Pun_Nombre: "T1 Motor principal",
    Maq_Id: 3
  },
  {
    _id: 7,
    Pun_Nombre: "T1 Mecanismo de tejido",
    Maq_Id: 3
  },
  {
    _id: 8,
    Pun_Nombre: "T2 Motor principal",
    Maq_Id: 4
  },
  {
    _id: 9,
    Pun_Nombre: "T2 Mecanismo de tejido",
    Maq_Id: 4
  },
  {
    _id: 10,
    Pun_Nombre: "S1 Motor del ventilador",
    Maq_Id: 5
  },
  {
    _id: 11,
    Pun_Nombre: "S1 Camara de secado",
    Maq_Id: 5
  },
  {
    _id: 12,
    Pun_Nombre: "H3 Motor principal",
    Maq_Id: 6
  },
  {
    _id: 13,
    Pun_Nombre: "H3 Husillo",
    Maq_Id: 6
  },
  {
    _id: 14,
    Pun_Nombre: "T3 Motor principal",
    Maq_Id: 7
  },
  {
    _id: 15,
    Pun_Nombre: "M1 Unidad de inyeccion",
    Maq_Id: 8
  },
  {
    _id: 16,
    Pun_Nombre: "M1 Sistema hidraulico",
    Maq_Id: 8
  },
  {
    _id: 17,
    Pun_Nombre: "M2 Unidad de inyeccion",
    Maq_Id: 9
  },
  {
    _id: 18,
    Pun_Nombre: "E1 Motor principal",
    Maq_Id: 10
  },
  {
    _id: 19,
    Pun_Nombre: "E1 Sistema de llenado",
    Maq_Id: 10
  }
]);

db.Sensor.insertMany([
  {
    _id: 1,
    Pun_Id: 1,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("80"),
    Sen_Estado: "Activo"
  },
  {
    _id: 2,
    Pun_Id: 1,
    Sen_Variable: "Vibracion",
    Sen_Unidad: "mm/s",
    Sen_ValorMinimo: NumberDecimal("0"),
    Sen_ValorMaximo: NumberDecimal("4.5"),
    Sen_Estado: "Activo"
  },
  {
    _id: 3,
    Pun_Id: 2,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("75"),
    Sen_Estado: "Activo"
  },
  {
    _id: 4,
    Pun_Id: 2,
    Sen_Variable: "Vibracion",
    Sen_Unidad: "mm/s",
    Sen_ValorMinimo: NumberDecimal("0"),
    Sen_ValorMaximo: NumberDecimal("5"),
    Sen_Estado: "Activo"
  },
  {
    _id: 5,
    Pun_Id: 3,
    Sen_Variable: "Velocidad",
    Sen_Unidad: "rpm",
    Sen_ValorMinimo: NumberDecimal("800"),
    Sen_ValorMaximo: NumberDecimal("1200"),
    Sen_Estado: "Activo"
  },
  {
    _id: 6,
    Pun_Id: 4,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("80"),
    Sen_Estado: "EN_MANTENIMIENTO"
  },
  {
    _id: 7,
    Pun_Id: 4,
    Sen_Variable: "Vibracion",
    Sen_Unidad: "mm/s",
    Sen_ValorMinimo: NumberDecimal("0"),
    Sen_ValorMaximo: NumberDecimal("4.5"),
    Sen_Estado: "EN_MANTENIMIENTO"
  },
  {
    _id: 8,
    Pun_Id: 5,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("75"),
    Sen_Estado: "Activo"
  },
  {
    _id: 9,
    Pun_Id: 6,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("80"),
    Sen_Estado: "Activo"
  },
  {
    _id: 10,
    Pun_Id: 6,
    Sen_Variable: "Vibracion",
    Sen_Unidad: "mm/s",
    Sen_ValorMinimo: NumberDecimal("0"),
    Sen_ValorMaximo: NumberDecimal("4.5"),
    Sen_Estado: "Activo"
  },
  {
    _id: 11,
    Pun_Id: 7,
    Sen_Variable: "Vibracion",
    Sen_Unidad: "mm/s",
    Sen_ValorMinimo: NumberDecimal("0"),
    Sen_ValorMaximo: NumberDecimal("5"),
    Sen_Estado: "Activo"
  },
  {
    _id: 12,
    Pun_Id: 8,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("80"),
    Sen_Estado: "Inactivo"
  },
  {
    _id: 13,
    Pun_Id: 10,
    Sen_Variable: "Vibracion",
    Sen_Unidad: "mm/s",
    Sen_ValorMinimo: NumberDecimal("0"),
    Sen_ValorMaximo: NumberDecimal("5"),
    Sen_Estado: "Activo"
  },
  {
    _id: 14,
    Pun_Id: 11,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("50"),
    Sen_ValorMaximo: NumberDecimal("120"),
    Sen_Estado: "Activo"
  },
  {
    _id: 15,
    Pun_Id: 12,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("85"),
    Sen_Estado: "Activo"
  },
  {
    _id: 16,
    Pun_Id: 12,
    Sen_Variable: "Vibracion",
    Sen_Unidad: "mm/s",
    Sen_ValorMinimo: NumberDecimal("0"),
    Sen_ValorMaximo: NumberDecimal("4"),
    Sen_Estado: "Activo"
  },
  {
    _id: 17,
    Pun_Id: 13,
    Sen_Variable: "Velocidad",
    Sen_Unidad: "rpm",
    Sen_ValorMinimo: NumberDecimal("900"),
    Sen_ValorMaximo: NumberDecimal("1300"),
    Sen_Estado: "Activo"
  },
  {
    _id: 18,
    Pun_Id: 15,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("160"),
    Sen_ValorMaximo: NumberDecimal("220"),
    Sen_Estado: "Activo"
  },
  {
    _id: 19,
    Pun_Id: 15,
    Sen_Variable: "Presion",
    Sen_Unidad: "bar",
    Sen_ValorMinimo: NumberDecimal("80"),
    Sen_ValorMaximo: NumberDecimal("150"),
    Sen_Estado: "Activo"
  },
  {
    _id: 20,
    Pun_Id: 16,
    Sen_Variable: "Presion",
    Sen_Unidad: "bar",
    Sen_ValorMinimo: NumberDecimal("60"),
    Sen_ValorMaximo: NumberDecimal("120"),
    Sen_Estado: "Activo"
  },
  {
    _id: 21,
    Pun_Id: 17,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("150"),
    Sen_ValorMaximo: NumberDecimal("210"),
    Sen_Estado: "Inactivo"
  },
  {
    _id: 22,
    Pun_Id: 18,
    Sen_Variable: "Temperatura",
    Sen_Unidad: "C",
    Sen_ValorMinimo: NumberDecimal("20"),
    Sen_ValorMaximo: NumberDecimal("80"),
    Sen_Estado: "Activo"
  },
  {
    _id: 23,
    Pun_Id: 19,
    Sen_Variable: "Presion",
    Sen_Unidad: "bar",
    Sen_ValorMinimo: NumberDecimal("2"),
    Sen_ValorMaximo: NumberDecimal("6"),
    Sen_Estado: "Activo"
  }
]);

db.LecturaSensor.insertMany([
  {
    _id: 1,
    Sen_Id: 1,
    Lec_FechaHora: ISODate("2026-10-01T08:00:00-05:00"),
    Lec_Valor: NumberDecimal("55")
  },
  {
    _id: 2,
    Sen_Id: 1,
    Lec_FechaHora: ISODate("2026-10-02T08:00:00-05:00"),
    Lec_Valor: NumberDecimal("80")
  },
  {
    _id: 3,
    Sen_Id: 1,
    Lec_FechaHora: ISODate("2026-10-03T08:00:00-05:00"),
    Lec_Valor: NumberDecimal("92")
  },
  {
    _id: 4,
    Sen_Id: 2,
    Lec_FechaHora: ISODate("2026-10-01T08:05:00-05:00"),
    Lec_Valor: NumberDecimal("2.1")
  },
  {
    _id: 5,
    Sen_Id: 2,
    Lec_FechaHora: ISODate("2026-10-02T08:05:00-05:00"),
    Lec_Valor: NumberDecimal("4.5")
  },
  {
    _id: 6,
    Sen_Id: 2,
    Lec_FechaHora: ISODate("2026-10-03T08:05:00-05:00"),
    Lec_Valor: NumberDecimal("5.8")
  },
  {
    _id: 7,
    Sen_Id: 3,
    Lec_FechaHora: ISODate("2026-10-01T08:10:00-05:00"),
    Lec_Valor: NumberDecimal("50")
  },
  {
    _id: 8,
    Sen_Id: 3,
    Lec_FechaHora: ISODate("2026-10-02T08:10:00-05:00"),
    Lec_Valor: NumberDecimal("60")
  },
  {
    _id: 9,
    Sen_Id: 3,
    Lec_FechaHora: ISODate("2026-10-03T08:10:00-05:00"),
    Lec_Valor: NumberDecimal("78")
  },
  {
    _id: 10,
    Sen_Id: 4,
    Lec_FechaHora: ISODate("2026-10-01T08:15:00-05:00"),
    Lec_Valor: NumberDecimal("1.8")
  },
  {
    _id: 11,
    Sen_Id: 4,
    Lec_FechaHora: ISODate("2026-10-02T08:15:00-05:00"),
    Lec_Valor: NumberDecimal("2.3")
  },
  {
    _id: 12,
    Sen_Id: 4,
    Lec_FechaHora: ISODate("2026-10-03T08:15:00-05:00"),
    Lec_Valor: NumberDecimal("2.7")
  },
  {
    _id: 13,
    Sen_Id: 5,
    Lec_FechaHora: ISODate("2026-10-01T08:20:00-05:00"),
    Lec_Valor: NumberDecimal("1000")
  },
  {
    _id: 14,
    Sen_Id: 5,
    Lec_FechaHora: ISODate("2026-10-02T08:20:00-05:00"),
    Lec_Valor: NumberDecimal("1100")
  },
  {
    _id: 15,
    Sen_Id: 5,
    Lec_FechaHora: ISODate("2026-10-03T08:20:00-05:00"),
    Lec_Valor: NumberDecimal("750")
  },
  {
    _id: 16,
    Sen_Id: 8,
    Lec_FechaHora: ISODate("2026-10-01T09:00:00-05:00"),
    Lec_Valor: NumberDecimal("48")
  },
  {
    _id: 17,
    Sen_Id: 8,
    Lec_FechaHora: ISODate("2026-10-02T09:00:00-05:00"),
    Lec_Valor: NumberDecimal("52")
  },
  {
    _id: 18,
    Sen_Id: 8,
    Lec_FechaHora: ISODate("2026-10-03T09:00:00-05:00"),
    Lec_Valor: NumberDecimal("58")
  },
  {
    _id: 19,
    Sen_Id: 9,
    Lec_FechaHora: ISODate("2026-10-01T09:05:00-05:00"),
    Lec_Valor: NumberDecimal("60")
  },
  {
    _id: 20,
    Sen_Id: 9,
    Lec_FechaHora: ISODate("2026-10-02T09:05:00-05:00"),
    Lec_Valor: NumberDecimal("65")
  },
  {
    _id: 21,
    Sen_Id: 9,
    Lec_FechaHora: ISODate("2026-10-03T09:05:00-05:00"),
    Lec_Valor: NumberDecimal("70")
  },
  {
    _id: 22,
    Sen_Id: 10,
    Lec_FechaHora: ISODate("2026-10-01T09:10:00-05:00"),
    Lec_Valor: NumberDecimal("2.2")
  },
  {
    _id: 23,
    Sen_Id: 10,
    Lec_FechaHora: ISODate("2026-10-02T09:10:00-05:00"),
    Lec_Valor: NumberDecimal("3.5")
  },
  {
    _id: 24,
    Sen_Id: 10,
    Lec_FechaHora: ISODate("2026-10-03T09:10:00-05:00"),
    Lec_Valor: NumberDecimal("4.8")
  },
  {
    _id: 25,
    Sen_Id: 14,
    Lec_FechaHora: ISODate("2026-10-01T10:00:00-05:00"),
    Lec_Valor: NumberDecimal("90")
  },
  {
    _id: 26,
    Sen_Id: 14,
    Lec_FechaHora: ISODate("2026-10-02T10:00:00-05:00"),
    Lec_Valor: NumberDecimal("120")
  },
  {
    _id: 27,
    Sen_Id: 14,
    Lec_FechaHora: ISODate("2026-10-03T10:00:00-05:00"),
    Lec_Valor: NumberDecimal("125")
  },
  {
    _id: 28,
    Sen_Id: 15,
    Lec_FechaHora: ISODate("2026-10-01T10:05:00-05:00"),
    Lec_Valor: NumberDecimal("62")
  },
  {
    _id: 29,
    Sen_Id: 15,
    Lec_FechaHora: ISODate("2026-10-02T10:05:00-05:00"),
    Lec_Valor: NumberDecimal("68")
  },
  {
    _id: 30,
    Sen_Id: 15,
    Lec_FechaHora: ISODate("2026-10-03T10:05:00-05:00"),
    Lec_Valor: NumberDecimal("72")
  },
  {
    _id: 31,
    Sen_Id: 17,
    Lec_FechaHora: ISODate("2026-10-01T10:10:00-05:00"),
    Lec_Valor: NumberDecimal("1000")
  },
  {
    _id: 32,
    Sen_Id: 17,
    Lec_FechaHora: ISODate("2026-10-02T10:10:00-05:00"),
    Lec_Valor: NumberDecimal("1150")
  },
  {
    _id: 33,
    Sen_Id: 17,
    Lec_FechaHora: ISODate("2026-10-03T10:10:00-05:00"),
    Lec_Valor: NumberDecimal("1250")
  },
  {
    _id: 34,
    Sen_Id: 18,
    Lec_FechaHora: ISODate("2026-10-01T11:00:00-05:00"),
    Lec_Valor: NumberDecimal("180")
  },
  {
    _id: 35,
    Sen_Id: 18,
    Lec_FechaHora: ISODate("2026-10-02T11:00:00-05:00"),
    Lec_Valor: NumberDecimal("205")
  },
  {
    _id: 36,
    Sen_Id: 18,
    Lec_FechaHora: ISODate("2026-10-03T11:00:00-05:00"),
    Lec_Valor: NumberDecimal("230")
  },
  {
    _id: 37,
    Sen_Id: 19,
    Lec_FechaHora: ISODate("2026-10-01T11:05:00-05:00"),
    Lec_Valor: NumberDecimal("100")
  },
  {
    _id: 38,
    Sen_Id: 19,
    Lec_FechaHora: ISODate("2026-10-02T11:05:00-05:00"),
    Lec_Valor: NumberDecimal("145")
  },
  {
    _id: 39,
    Sen_Id: 19,
    Lec_FechaHora: ISODate("2026-10-03T11:05:00-05:00"),
    Lec_Valor: NumberDecimal("155")
  },
  {
    _id: 40,
    Sen_Id: 20,
    Lec_FechaHora: ISODate("2026-10-01T11:10:00-05:00"),
    Lec_Valor: NumberDecimal("85")
  },
  {
    _id: 41,
    Sen_Id: 20,
    Lec_FechaHora: ISODate("2026-10-02T11:10:00-05:00"),
    Lec_Valor: NumberDecimal("95")
  },
  {
    _id: 42,
    Sen_Id: 20,
    Lec_FechaHora: ISODate("2026-10-03T11:10:00-05:00"),
    Lec_Valor: NumberDecimal("100")
  },
  {
    _id: 43,
    Sen_Id: 22,
    Lec_FechaHora: ISODate("2026-10-01T12:00:00-05:00"),
    Lec_Valor: NumberDecimal("54")
  },
  {
    _id: 44,
    Sen_Id: 22,
    Lec_FechaHora: ISODate("2026-10-02T12:00:00-05:00"),
    Lec_Valor: NumberDecimal("61")
  },
  {
    _id: 45,
    Sen_Id: 22,
    Lec_FechaHora: ISODate("2026-10-03T12:00:00-05:00"),
    Lec_Valor: NumberDecimal("67")
  },
  {
    _id: 46,
    Sen_Id: 23,
    Lec_FechaHora: ISODate("2026-10-01T12:05:00-05:00"),
    Lec_Valor: NumberDecimal("3.5")
  },
  {
    _id: 47,
    Sen_Id: 23,
    Lec_FechaHora: ISODate("2026-10-02T12:05:00-05:00"),
    Lec_Valor: NumberDecimal("5.5")
  },
  {
    _id: 48,
    Sen_Id: 23,
    Lec_FechaHora: ISODate("2026-10-03T12:05:00-05:00"),
    Lec_Valor: NumberDecimal("1.5")
  }
]);

db.Alerta.insertMany([
  {
    _id: 1,
    Lec_Id: 3,
    Ale_Nivel: "ALTA",
    Ale_Mensaje: "Temperatura del motor H1 por encima del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T08:00:00-05:00"),
    Ale_FechaHoraAtencion: ISODate("2026-10-03T08:15:00-05:00"),
    Ale_Estado: "RESUELTA",
    Lectura: {
      Lec_Id: 3,
      Lec_FechaHora: ISODate("2026-10-03T08:00:00-05:00"),
      Lec_Valor: NumberDecimal("92"),
      Sen_Id: 1,
      Sen_Variable: "Temperatura",
      Sen_Unidad: "C",
      Sen_ValorMinimo: NumberDecimal("20"),
      Sen_ValorMaximo: NumberDecimal("80")
    },
    Ubicacion: {
      Pla_Id: 1,
      Pla_Nombre: "GS Textil Ate",
      Maq_Id: 1,
      Maq_Nombre: "Hiladora H1",
      Pun_Id: 1,
      Pun_Nombre: "H1 Motor principal"
    }
  },
  {
    _id: 2,
    Lec_Id: 6,
    Ale_Nivel: "MEDIA",
    Ale_Mensaje: "Vibracion del motor H1 por encima del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T08:05:00-05:00"),
    Ale_FechaHoraAtencion: ISODate("2026-10-03T08:20:00-05:00"),
    Ale_Estado: "RESUELTA",
    Lectura: {
      Lec_Id: 6,
      Lec_FechaHora: ISODate("2026-10-03T08:05:00-05:00"),
      Lec_Valor: NumberDecimal("5.8"),
      Sen_Id: 2,
      Sen_Variable: "Vibracion",
      Sen_Unidad: "mm/s",
      Sen_ValorMinimo: NumberDecimal("0"),
      Sen_ValorMaximo: NumberDecimal("4.5")
    },
    Ubicacion: {
      Pla_Id: 1,
      Pla_Nombre: "GS Textil Ate",
      Maq_Id: 1,
      Maq_Nombre: "Hiladora H1",
      Pun_Id: 1,
      Pun_Nombre: "H1 Motor principal"
    }
  },
  {
    _id: 3,
    Lec_Id: 9,
    Ale_Nivel: "ALTA",
    Ale_Mensaje: "Temperatura del rodamiento H1 por encima del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T08:10:00-05:00"),
    Ale_FechaHoraAtencion: ISODate("2026-10-03T08:35:00-05:00"),
    Ale_Estado: "ATENDIDA",
    Lectura: {
      Lec_Id: 9,
      Lec_FechaHora: ISODate("2026-10-03T08:10:00-05:00"),
      Lec_Valor: NumberDecimal("78"),
      Sen_Id: 3,
      Sen_Variable: "Temperatura",
      Sen_Unidad: "C",
      Sen_ValorMinimo: NumberDecimal("20"),
      Sen_ValorMaximo: NumberDecimal("75")
    },
    Ubicacion: {
      Pla_Id: 1,
      Pla_Nombre: "GS Textil Ate",
      Maq_Id: 1,
      Maq_Nombre: "Hiladora H1",
      Pun_Id: 2,
      Pun_Nombre: "H1 Rodamiento"
    }
  },
  {
    _id: 4,
    Lec_Id: 15,
    Ale_Nivel: "MEDIA",
    Ale_Mensaje: "Velocidad del husillo H1 por debajo del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T08:20:00-05:00"),
    Ale_FechaHoraAtencion: ISODate("2026-10-03T08:45:00-05:00"),
    Ale_Estado: "DESCARTADA",
    Lectura: {
      Lec_Id: 15,
      Lec_FechaHora: ISODate("2026-10-03T08:20:00-05:00"),
      Lec_Valor: NumberDecimal("750"),
      Sen_Id: 5,
      Sen_Variable: "Velocidad",
      Sen_Unidad: "rpm",
      Sen_ValorMinimo: NumberDecimal("800"),
      Sen_ValorMaximo: NumberDecimal("1200")
    },
    Ubicacion: {
      Pla_Id: 1,
      Pla_Nombre: "GS Textil Ate",
      Maq_Id: 1,
      Maq_Nombre: "Hiladora H1",
      Pun_Id: 3,
      Pun_Nombre: "H1 Husillo"
    }
  },
  {
    _id: 5,
    Lec_Id: 24,
    Ale_Nivel: "MEDIA",
    Ale_Mensaje: "Vibracion del motor T1 por encima del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T09:10:00-05:00"),
    Ale_FechaHoraAtencion: ISODate("2026-10-03T09:30:00-05:00"),
    Ale_Estado: "RESUELTA",
    Lectura: {
      Lec_Id: 24,
      Lec_FechaHora: ISODate("2026-10-03T09:10:00-05:00"),
      Lec_Valor: NumberDecimal("4.8"),
      Sen_Id: 10,
      Sen_Variable: "Vibracion",
      Sen_Unidad: "mm/s",
      Sen_ValorMinimo: NumberDecimal("0"),
      Sen_ValorMaximo: NumberDecimal("4.5")
    },
    Ubicacion: {
      Pla_Id: 1,
      Pla_Nombre: "GS Textil Ate",
      Maq_Id: 3,
      Maq_Nombre: "Telar T1",
      Pun_Id: 6,
      Pun_Nombre: "T1 Motor principal"
    }
  },
  {
    _id: 6,
    Lec_Id: 27,
    Ale_Nivel: "ALTA",
    Ale_Mensaje: "Temperatura de la camara de secado por encima del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T10:00:00-05:00"),
    Ale_FechaHoraAtencion: ISODate("2026-10-03T10:25:00-05:00"),
    Ale_Estado: "ATENDIDA",
    Lectura: {
      Lec_Id: 27,
      Lec_FechaHora: ISODate("2026-10-03T10:00:00-05:00"),
      Lec_Valor: NumberDecimal("125"),
      Sen_Id: 14,
      Sen_Variable: "Temperatura",
      Sen_Unidad: "C",
      Sen_ValorMinimo: NumberDecimal("50"),
      Sen_ValorMaximo: NumberDecimal("120")
    },
    Ubicacion: {
      Pla_Id: 1,
      Pla_Nombre: "GS Textil Ate",
      Maq_Id: 5,
      Maq_Nombre: "Secadora S1",
      Pun_Id: 11,
      Pun_Nombre: "S1 Camara de secado"
    }
  },
  {
    _id: 7,
    Lec_Id: 36,
    Ale_Nivel: "CRITICA",
    Ale_Mensaje: "Temperatura de la unidad de inyeccion M1 por encima del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T11:00:00-05:00"),
    Ale_FechaHoraAtencion: ISODate("2026-10-03T11:05:00-05:00"),
    Ale_Estado: "ATENDIDA",
    Lectura: {
      Lec_Id: 36,
      Lec_FechaHora: ISODate("2026-10-03T11:00:00-05:00"),
      Lec_Valor: NumberDecimal("230"),
      Sen_Id: 18,
      Sen_Variable: "Temperatura",
      Sen_Unidad: "C",
      Sen_ValorMinimo: NumberDecimal("160"),
      Sen_ValorMaximo: NumberDecimal("220")
    },
    Ubicacion: {
      Pla_Id: 3,
      Pla_Nombre: "GS Envases Callao",
      Maq_Id: 8,
      Maq_Nombre: "Moldeadora M1",
      Pun_Id: 15,
      Pun_Nombre: "M1 Unidad de inyeccion"
    }
  },
  {
    _id: 8,
    Lec_Id: 39,
    Ale_Nivel: "ALTA",
    Ale_Mensaje: "Presion de la unidad de inyeccion M1 por encima del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T11:05:00-05:00"),
    Ale_FechaHoraAtencion: null,
    Ale_Estado: "PENDIENTE",
    Lectura: {
      Lec_Id: 39,
      Lec_FechaHora: ISODate("2026-10-03T11:05:00-05:00"),
      Lec_Valor: NumberDecimal("155"),
      Sen_Id: 19,
      Sen_Variable: "Presion",
      Sen_Unidad: "bar",
      Sen_ValorMinimo: NumberDecimal("80"),
      Sen_ValorMaximo: NumberDecimal("150")
    },
    Ubicacion: {
      Pla_Id: 3,
      Pla_Nombre: "GS Envases Callao",
      Maq_Id: 8,
      Maq_Nombre: "Moldeadora M1",
      Pun_Id: 15,
      Pun_Nombre: "M1 Unidad de inyeccion"
    }
  },
  {
    _id: 9,
    Lec_Id: 48,
    Ale_Nivel: "MEDIA",
    Ale_Mensaje: "Presion del sistema de llenado E1 por debajo del limite",
    Ale_FechaHoraGeneracion: ISODate("2026-10-03T12:05:00-05:00"),
    Ale_FechaHoraAtencion: null,
    Ale_Estado: "PENDIENTE",
    Lectura: {
      Lec_Id: 48,
      Lec_FechaHora: ISODate("2026-10-03T12:05:00-05:00"),
      Lec_Valor: NumberDecimal("1.5"),
      Sen_Id: 23,
      Sen_Variable: "Presion",
      Sen_Unidad: "bar",
      Sen_ValorMinimo: NumberDecimal("2"),
      Sen_ValorMaximo: NumberDecimal("6")
    },
    Ubicacion: {
      Pla_Id: 3,
      Pla_Nombre: "GS Envases Callao",
      Maq_Id: 10,
      Maq_Nombre: "Envasadora E1",
      Pun_Id: 19,
      Pun_Nombre: "E1 Sistema de llenado"
    }
  }
]);

db.CasoEquipo.insertMany([
  {
    _id: 1,
    Pun_Id: 1,
    Cas_Origen: "ALERTA",
    Cas_Descripcion: "Temperatura y vibracion elevadas en el motor H1",
    Cas_FechaHoraApertura: ISODate("2026-10-03T08:00:00-05:00"),
    Cas_FechaHoraCierre: ISODate("2026-10-03T13:00:00-05:00"),
    EquipoAfectado: {
      Pun_Id: 1,
      Pun_Nombre: "H1 Motor principal",
      Maq_Id: 1
    },
    Falla: {
      Fal_Id: 1,
      Fal_Nombre: "Sobrecalentamiento del motor H1",
      Fal_Severidad: "ALTA",
      Fal_Estado: "RESUELTA",
      Fal_OrigenCausa: "EQUIPO"
    }
  },
  {
    _id: 2,
    Pun_Id: 2,
    Cas_Origen: "ALERTA",
    Cas_Descripcion: "Temperatura elevada en el rodamiento H1",
    Cas_FechaHoraApertura: ISODate("2026-10-03T08:10:00-05:00"),
    Cas_FechaHoraCierre: null,
    EquipoAfectado: {
      Pun_Id: 2,
      Pun_Nombre: "H1 Rodamiento",
      Maq_Id: 1
    },
    Falla: {
      Fal_Id: 2,
      Fal_Nombre: "Calentamiento del rodamiento H1",
      Fal_Severidad: "ALTA",
      Fal_Estado: "EN_DIAGNOSTICO",
      Fal_OrigenCausa: "EQUIPO"
    }
  },
  {
    _id: 3,
    Pun_Id: 3,
    Cas_Origen: "ALERTA",
    Cas_Descripcion: "Velocidad baja en el husillo H1",
    Cas_FechaHoraApertura: ISODate("2026-10-03T08:20:00-05:00"),
    Cas_FechaHoraCierre: ISODate("2026-10-03T09:00:00-05:00"),
    EquipoAfectado: {
      Pun_Id: 3,
      Pun_Nombre: "H1 Husillo",
      Maq_Id: 1
    }
  },
  {
    _id: 4,
    Pun_Id: 6,
    Cas_Origen: "ALERTA",
    Cas_Descripcion: "Vibracion elevada en el motor T1",
    Cas_FechaHoraApertura: ISODate("2026-10-03T09:10:00-05:00"),
    Cas_FechaHoraCierre: ISODate("2026-10-03T14:30:00-05:00"),
    EquipoAfectado: {
      Pun_Id: 6,
      Pun_Nombre: "T1 Motor principal",
      Maq_Id: 3
    },
    Falla: {
      Fal_Id: 3,
      Fal_Nombre: "Vibracion excesiva del motor T1",
      Fal_Severidad: "MEDIA",
      Fal_Estado: "RESUELTA",
      Fal_OrigenCausa: "EQUIPO"
    }
  },
  {
    _id: 5,
    Pun_Id: 11,
    Cas_Origen: "ALERTA",
    Cas_Descripcion: "Temperatura elevada en la camara de secado",
    Cas_FechaHoraApertura: ISODate("2026-10-03T10:00:00-05:00"),
    Cas_FechaHoraCierre: null,
    EquipoAfectado: {
      Pun_Id: 11,
      Pun_Nombre: "S1 Camara de secado",
      Maq_Id: 5
    },
    Falla: {
      Fal_Id: 4,
      Fal_Nombre: "Temperatura elevada en camara S1",
      Fal_Severidad: "ALTA",
      Fal_Estado: "EN_DIAGNOSTICO",
      Fal_OrigenCausa: null
    }
  },
  {
    _id: 6,
    Pun_Id: 15,
    Cas_Origen: "ALERTA",
    Cas_Descripcion: "Temperatura y presion elevadas en la unidad de inyeccion M1",
    Cas_FechaHoraApertura: ISODate("2026-10-03T11:00:00-05:00"),
    Cas_FechaHoraCierre: null,
    EquipoAfectado: {
      Pun_Id: 15,
      Pun_Nombre: "M1 Unidad de inyeccion",
      Maq_Id: 8
    },
    Falla: {
      Fal_Id: 5,
      Fal_Nombre: "Sobrepresion en unidad de inyeccion M1",
      Fal_Severidad: "CRITICA",
      Fal_Estado: "EN_REPARACION",
      Fal_OrigenCausa: "EQUIPO"
    }
  },
  {
    _id: 7,
    Pun_Id: 19,
    Cas_Origen: "ALERTA",
    Cas_Descripcion: "Presion baja en el sistema de llenado E1",
    Cas_FechaHoraApertura: ISODate("2026-10-03T12:05:00-05:00"),
    Cas_FechaHoraCierre: null,
    EquipoAfectado: {
      Pun_Id: 19,
      Pun_Nombre: "E1 Sistema de llenado",
      Maq_Id: 10
    },
    Falla: {
      Fal_Id: 6,
      Fal_Nombre: "Presion baja en llenado E1",
      Fal_Severidad: "MEDIA",
      Fal_Estado: "REPORTADA",
      Fal_OrigenCausa: null
    }
  },
  {
    _id: 8,
    Pun_Id: 13,
    Cas_Origen: "PREVENTIVO",
    Cas_Descripcion: "Revision programada del husillo H3",
    Cas_FechaHoraApertura: ISODate("2026-10-02T08:00:00-05:00"),
    Cas_FechaHoraCierre: ISODate("2026-10-02T12:00:00-05:00"),
    EquipoAfectado: {
      Pun_Id: 13,
      Pun_Nombre: "H3 Husillo",
      Maq_Id: 6
    }
  },
  {
    _id: 9,
    Pun_Id: 7,
    Cas_Origen: "INCIDENCIA",
    Cas_Descripcion: "Ruido irregular en el mecanismo de tejido T1",
    Cas_FechaHoraApertura: ISODate("2026-10-04T08:00:00-05:00"),
    Cas_FechaHoraCierre: null,
    EquipoAfectado: {
      Pun_Id: 7,
      Pun_Nombre: "T1 Mecanismo de tejido",
      Maq_Id: 3
    },
    Falla: {
      Fal_Id: 7,
      Fal_Nombre: "Ruido en mecanismo de tejido T1",
      Fal_Severidad: "BAJA",
      Fal_Estado: "REPORTADA",
      Fal_OrigenCausa: null
    }
  }
]);

db.Falla.insertMany([
  {
    _id: 1,
    Cas_Id: 1,
    Fal_Nombre: "Sobrecalentamiento del motor H1",
    Fal_Tipo: "Mecanica",
    Fal_OrigenCausa: "EQUIPO",
    Fal_Severidad: "ALTA",
    Fal_FechaHoraInicio: ISODate("2026-10-03T07:50:00-05:00"),
    Fal_FechaHoraReporte: ISODate("2026-10-03T08:10:00-05:00"),
    Fal_Estado: "RESUELTA",
    Fal_CausaRaiz: "Obstruccion del sistema de ventilacion"
  },
  {
    _id: 2,
    Cas_Id: 2,
    Fal_Nombre: "Calentamiento del rodamiento H1",
    Fal_Tipo: "Mecanica",
    Fal_OrigenCausa: "EQUIPO",
    Fal_Severidad: "ALTA",
    Fal_FechaHoraInicio: ISODate("2026-10-03T08:00:00-05:00"),
    Fal_FechaHoraReporte: ISODate("2026-10-03T08:20:00-05:00"),
    Fal_Estado: "EN_DIAGNOSTICO",
    Fal_CausaRaiz: null
  },
  {
    _id: 3,
    Cas_Id: 4,
    Fal_Nombre: "Vibracion excesiva del motor T1",
    Fal_Tipo: "Mecanica",
    Fal_OrigenCausa: "EQUIPO",
    Fal_Severidad: "MEDIA",
    Fal_FechaHoraInicio: ISODate("2026-10-03T09:00:00-05:00"),
    Fal_FechaHoraReporte: ISODate("2026-10-03T09:20:00-05:00"),
    Fal_Estado: "RESUELTA",
    Fal_CausaRaiz: "Desalineacion del acoplamiento"
  },
  {
    _id: 4,
    Cas_Id: 5,
    Fal_Nombre: "Temperatura elevada en camara S1",
    Fal_Tipo: "Termica",
    Fal_OrigenCausa: null,
    Fal_Severidad: "ALTA",
    Fal_FechaHoraInicio: null,
    Fal_FechaHoraReporte: ISODate("2026-10-03T10:10:00-05:00"),
    Fal_Estado: "EN_DIAGNOSTICO",
    Fal_CausaRaiz: null
  },
  {
    _id: 5,
    Cas_Id: 6,
    Fal_Nombre: "Sobrepresion en unidad de inyeccion M1",
    Fal_Tipo: "Hidraulica",
    Fal_OrigenCausa: "EQUIPO",
    Fal_Severidad: "CRITICA",
    Fal_FechaHoraInicio: ISODate("2026-10-03T10:55:00-05:00"),
    Fal_FechaHoraReporte: ISODate("2026-10-03T11:10:00-05:00"),
    Fal_Estado: "EN_REPARACION",
    Fal_CausaRaiz: "Valvula de control obstruida"
  },
  {
    _id: 6,
    Cas_Id: 7,
    Fal_Nombre: "Presion baja en llenado E1",
    Fal_Tipo: "Neumatica",
    Fal_OrigenCausa: null,
    Fal_Severidad: "MEDIA",
    Fal_FechaHoraInicio: null,
    Fal_FechaHoraReporte: ISODate("2026-10-03T12:15:00-05:00"),
    Fal_Estado: "REPORTADA",
    Fal_CausaRaiz: null
  },
  {
    _id: 7,
    Cas_Id: 9,
    Fal_Nombre: "Ruido en mecanismo de tejido T1",
    Fal_Tipo: "Mecanica",
    Fal_OrigenCausa: null,
    Fal_Severidad: "BAJA",
    Fal_FechaHoraInicio: ISODate("2026-10-04T07:50:00-05:00"),
    Fal_FechaHoraReporte: ISODate("2026-10-04T08:10:00-05:00"),
    Fal_Estado: "REPORTADA",
    Fal_CausaRaiz: null
  }
]);

db.ValidacionFalla.insertMany([
  {
    _id: 1,
    Fal_Id: 1,
    Val_Analista: "Ana Torres",
    Val_FechaHora: ISODate("2026-10-03T08:25:00-05:00"),
    Val_Resultado: "APROBADA",
    Val_Motivo: "Se confirma el sobrecalentamiento durante la inspeccion."
  },
  {
    _id: 2,
    Fal_Id: 2,
    Val_Analista: "Luis Mendoza",
    Val_FechaHora: ISODate("2026-10-03T08:40:00-05:00"),
    Val_Resultado: "OBSERVADA",
    Val_Motivo: "Se requieren mediciones adicionales del rodamiento."
  },
  {
    _id: 3,
    Fal_Id: 3,
    Val_Analista: "Ana Torres",
    Val_FechaHora: ISODate("2026-10-03T09:40:00-05:00"),
    Val_Resultado: "APROBADA",
    Val_Motivo: "La vibracion se confirma con una medicion en el motor."
  },
  {
    _id: 4,
    Fal_Id: 4,
    Val_Analista: "Luis Mendoza",
    Val_FechaHora: ISODate("2026-10-03T10:30:00-05:00"),
    Val_Resultado: "RECHAZADA",
    Val_Motivo: "La primera medicion no permite confirmar la falla."
  },
  {
    _id: 5,
    Fal_Id: 4,
    Val_Analista: "Luis Mendoza",
    Val_FechaHora: ISODate("2026-10-03T11:15:00-05:00"),
    Val_Resultado: "OBSERVADA",
    Val_Motivo: "Una nueva medicion requiere revisar el sistema de control termico."
  },
  {
    _id: 6,
    Fal_Id: 5,
    Val_Analista: "Carla Rojas",
    Val_FechaHora: ISODate("2026-10-03T11:20:00-05:00"),
    Val_Resultado: "OBSERVADA",
    Val_Motivo: "Se solicita revisar la valvula antes de aprobar el diagnostico."
  },
  {
    _id: 7,
    Fal_Id: 5,
    Val_Analista: "Carla Rojas",
    Val_FechaHora: ISODate("2026-10-03T11:40:00-05:00"),
    Val_Resultado: "APROBADA",
    Val_Motivo: "Se confirma la obstruccion de la valvula de control."
  }
]);

db.Intervencion.insertMany([
  {
    _id: 1,
    Cas_Id: 1,
    Int_Responsable: "Diego Ruiz",
    Int_TrabajoRealizado: "Limpieza del sistema de ventilacion del motor H1",
    Int_FechaHoraInicio: ISODate("2026-10-03T09:00:00-05:00"),
    Int_FechaHoraFin: ISODate("2026-10-03T11:00:00-05:00"),
    Materiales: [
      {
        Com_Id: 2,
        Com_Nombre: "Filtro de ventilacion"
      }
    ]
  },
  {
    _id: 2,
    Cas_Id: 2,
    Int_Responsable: "Julia Paredes",
    Int_TrabajoRealizado: "Medicion de temperatura y vibracion del rodamiento H1",
    Int_FechaHoraInicio: ISODate("2026-10-03T09:00:00-05:00"),
    Int_FechaHoraFin: ISODate("2026-10-03T10:30:00-05:00"),
    Mantenimiento: {
      Man_Id: 1,
      Man_Tipo: "PREDICTIVO",
      Man_FechaHoraProgramada: ISODate("2026-10-03T09:00:00-05:00")
    },
    Materiales: []
  },
  {
    _id: 3,
    Cas_Id: 4,
    Int_Responsable: "Diego Ruiz",
    Int_TrabajoRealizado: "Alineacion del acoplamiento del motor T1",
    Int_FechaHoraInicio: ISODate("2026-10-03T10:00:00-05:00"),
    Int_FechaHoraFin: ISODate("2026-10-03T13:00:00-05:00"),
    Materiales: [
      {
        Com_Id: 3,
        Com_Nombre: "Acoplamiento elastico"
      }
    ]
  },
  {
    _id: 4,
    Cas_Id: 5,
    Int_Responsable: "Julia Paredes",
    Int_TrabajoRealizado: "Inspeccion del control termico de la camara S1",
    Int_FechaHoraInicio: ISODate("2026-10-03T11:30:00-05:00"),
    Int_FechaHoraFin: ISODate("2026-10-03T12:30:00-05:00"),
    Materiales: []
  },
  {
    _id: 5,
    Cas_Id: 6,
    Int_Responsable: "Marco Flores",
    Int_TrabajoRealizado: "Desmontaje de la valvula de control de M1",
    Int_FechaHoraInicio: ISODate("2026-10-03T12:00:00-05:00"),
    Int_FechaHoraFin: null,
    Mantenimiento: {
      Man_Id: 2,
      Man_Tipo: "CORRECTIVO",
      Man_FechaHoraProgramada: ISODate("2026-10-03T12:00:00-05:00")
    },
    Materiales: [
      {
        Com_Id: 4,
        Com_Nombre: "Valvula de control"
      }
    ]
  },
  {
    _id: 6,
    Cas_Id: 8,
    Int_Responsable: "Marco Flores",
    Int_TrabajoRealizado: "Limpieza y lubricacion programada del husillo H3",
    Int_FechaHoraInicio: ISODate("2026-10-02T08:30:00-05:00"),
    Int_FechaHoraFin: ISODate("2026-10-02T10:30:00-05:00"),
    Materiales: [
      {
        Com_Id: 5,
        Com_Nombre: "Lubricante de husillo"
      }
    ]
  },
  {
    _id: 7,
    Cas_Id: 9,
    Int_Responsable: "Julia Paredes",
    Int_TrabajoRealizado: "Medicion de vibracion prevista en el mecanismo T1",
    Int_FechaHoraInicio: null,
    Int_FechaHoraFin: null,
    Mantenimiento: {
      Man_Id: 3,
      Man_Tipo: "PREDICTIVO",
      Man_FechaHoraProgramada: ISODate("2026-11-30T09:00:00-05:00")
    },
    Materiales: []
  }
]);

db.Mantenimiento.insertMany([
  {
    _id: 1,
    Int_Id: 2,
    Man_Tipo: "PREDICTIVO",
    Man_FechaHoraProgramada: ISODate("2026-10-03T09:00:00-05:00")
  },
  {
    _id: 2,
    Int_Id: 5,
    Man_Tipo: "CORRECTIVO",
    Man_FechaHoraProgramada: ISODate("2026-10-03T12:00:00-05:00")
  },
  {
    _id: 3,
    Int_Id: 7,
    Man_Tipo: "PREDICTIVO",
    Man_FechaHoraProgramada: ISODate("2026-11-30T09:00:00-05:00")
  }
]);

db.HistorialMantenimiento.insertMany([
  {
    _id: 1,
    Man_Id: 1,
    Hem_Estado: "PENDIENTE",
    Hem_FechaHoraCambio: ISODate("2026-10-03T08:45:00-05:00")
  },
  {
    _id: 2,
    Man_Id: 1,
    Hem_Estado: "EN_REPARACION",
    Hem_FechaHoraCambio: ISODate("2026-10-03T09:00:00-05:00")
  },
  {
    _id: 3,
    Man_Id: 1,
    Hem_Estado: "EN_OBSERVACION",
    Hem_FechaHoraCambio: ISODate("2026-10-03T10:30:00-05:00")
  },
  {
    _id: 4,
    Man_Id: 2,
    Hem_Estado: "PENDIENTE",
    Hem_FechaHoraCambio: ISODate("2026-10-03T11:45:00-05:00")
  },
  {
    _id: 5,
    Man_Id: 2,
    Hem_Estado: "EN_REPARACION",
    Hem_FechaHoraCambio: ISODate("2026-10-03T12:00:00-05:00")
  },
  {
    _id: 6,
    Man_Id: 3,
    Hem_Estado: "PENDIENTE",
    Hem_FechaHoraCambio: ISODate("2026-11-29T08:00:00-05:00")
  }
]);

db.Componente.insertMany([
  {
    _id: 1,
    Com_Nombre: "Rodamiento 6205",
    Com_Categoria: "Mecanica",
    Com_Marca: "Rodatec",
    Com_Modelo: "6205-2RS",
    Com_VidaUtilEstimadaHoras: 12000
  },
  {
    _id: 2,
    Com_Nombre: "Filtro de ventilacion",
    Com_Categoria: "Ventilacion",
    Com_Marca: "Airex",
    Com_Modelo: "FV-80",
    Com_VidaUtilEstimadaHoras: 2500
  },
  {
    _id: 3,
    Com_Nombre: "Acoplamiento elastico",
    Com_Categoria: "Mecanica",
    Com_Marca: "Mecaflex",
    Com_Modelo: "AE-40",
    Com_VidaUtilEstimadaHoras: 10000
  },
  {
    _id: 4,
    Com_Nombre: "Valvula de control",
    Com_Categoria: "Hidraulica",
    Com_Marca: "Hidrotec",
    Com_Modelo: "VC-120",
    Com_VidaUtilEstimadaHoras: 15000
  },
  {
    _id: 5,
    Com_Nombre: "Lubricante de husillo",
    Com_Categoria: "Consumible",
    Com_Marca: "Lubitex",
    Com_Modelo: "LH-32",
    Com_VidaUtilEstimadaHoras: null
  },
  {
    _id: 6,
    Com_Nombre: "Regulador de presion",
    Com_Categoria: "Neumatica",
    Com_Marca: "Fluimac",
    Com_Modelo: "RP-6",
    Com_VidaUtilEstimadaHoras: 8000
  }
]);

db.Proveedor.insertMany([
  {
    _id: 1,
    Pro_RazonSocial: "Suministros Mecanicos del Pacifico",
    Pro_Ruc: "20990002001",
    Pro_TipoServicio: "Repuestos mecanicos",
    Pro_Homologado: true,
    Pro_Estado: "Activo"
  },
  {
    _id: 2,
    Pro_RazonSocial: "Control de Fluidos Andinos",
    Pro_Ruc: "20990002002",
    Pro_TipoServicio: "Repuestos hidraulicos y neumaticos",
    Pro_Homologado: true,
    Pro_Estado: "Activo"
  },
  {
    _id: 3,
    Pro_RazonSocial: "Insumos Industriales del Sur",
    Pro_Ruc: "20990002003",
    Pro_TipoServicio: "Filtros y lubricantes",
    Pro_Homologado: false,
    Pro_Estado: "Activo"
  },
  {
    _id: 4,
    Pro_RazonSocial: "Repuestos Industriales Central",
    Pro_Ruc: "20990002004",
    Pro_TipoServicio: "Repuestos mecanicos",
    Pro_Homologado: false,
    Pro_Estado: "Inactivo"
  }
]);

db.LoteMaterial.insertMany([
  {
    _id: 1,
    Com_Id: 1,
    Pro_Id: 1,
    Lot_Referencia: "LT-001",
    Lot_Ubicacion: "Almacen Ate A1",
    Lot_StockActual: 12,
    Lot_CostoUnitario: NumberDecimal("58.50"),
    Componente: {
      Com_Id: 1,
      Com_Nombre: "Rodamiento 6205",
      Com_Marca: "Rodatec",
      Com_Modelo: "6205-2RS"
    },
    Proveedor: {
      Pro_Id: 1,
      Pro_RazonSocial: "Suministros Mecanicos del Pacifico"
    }
  },
  {
    _id: 2,
    Com_Id: 1,
    Pro_Id: 4,
    Lot_Referencia: "LT-002",
    Lot_Ubicacion: "Almacen Lurin B1",
    Lot_StockActual: 0,
    Lot_CostoUnitario: NumberDecimal("52.00"),
    Componente: {
      Com_Id: 1,
      Com_Nombre: "Rodamiento 6205",
      Com_Marca: "Rodatec",
      Com_Modelo: "6205-2RS"
    },
    Proveedor: {
      Pro_Id: 4,
      Pro_RazonSocial: "Repuestos Industriales Central"
    }
  },
  {
    _id: 3,
    Com_Id: 2,
    Pro_Id: 3,
    Lot_Referencia: "LT-003",
    Lot_Ubicacion: "Almacen Ate A2",
    Lot_StockActual: 8,
    Lot_CostoUnitario: NumberDecimal("34.90"),
    Componente: {
      Com_Id: 2,
      Com_Nombre: "Filtro de ventilacion",
      Com_Marca: "Airex",
      Com_Modelo: "FV-80"
    },
    Proveedor: {
      Pro_Id: 3,
      Pro_RazonSocial: "Insumos Industriales del Sur"
    }
  },
  {
    _id: 4,
    Com_Id: 3,
    Pro_Id: 1,
    Lot_Referencia: "LT-004",
    Lot_Ubicacion: "Almacen Ate A3",
    Lot_StockActual: 4,
    Lot_CostoUnitario: NumberDecimal("185.00"),
    Componente: {
      Com_Id: 3,
      Com_Nombre: "Acoplamiento elastico",
      Com_Marca: "Mecaflex",
      Com_Modelo: "AE-40"
    },
    Proveedor: {
      Pro_Id: 1,
      Pro_RazonSocial: "Suministros Mecanicos del Pacifico"
    }
  },
  {
    _id: 5,
    Com_Id: 4,
    Pro_Id: 2,
    Lot_Referencia: "LT-005",
    Lot_Ubicacion: "Almacen Callao C1",
    Lot_StockActual: 2,
    Lot_CostoUnitario: NumberDecimal("780.00"),
    Componente: {
      Com_Id: 4,
      Com_Nombre: "Valvula de control",
      Com_Marca: "Hidrotec",
      Com_Modelo: "VC-120"
    },
    Proveedor: {
      Pro_Id: 2,
      Pro_RazonSocial: "Control de Fluidos Andinos"
    }
  },
  {
    _id: 6,
    Com_Id: 4,
    Pro_Id: 2,
    Lot_Referencia: "LT-006",
    Lot_Ubicacion: "Almacen Callao C2",
    Lot_StockActual: 0,
    Lot_CostoUnitario: NumberDecimal("745.00"),
    Componente: {
      Com_Id: 4,
      Com_Nombre: "Valvula de control",
      Com_Marca: "Hidrotec",
      Com_Modelo: "VC-120"
    },
    Proveedor: {
      Pro_Id: 2,
      Pro_RazonSocial: "Control de Fluidos Andinos"
    }
  },
  {
    _id: 7,
    Com_Id: 5,
    Pro_Id: 3,
    Lot_Referencia: "LT-007",
    Lot_Ubicacion: "Almacen Lurin B2",
    Lot_StockActual: 16,
    Lot_CostoUnitario: NumberDecimal("42.50"),
    Componente: {
      Com_Id: 5,
      Com_Nombre: "Lubricante de husillo",
      Com_Marca: "Lubitex",
      Com_Modelo: "LH-32"
    },
    Proveedor: {
      Pro_Id: 3,
      Pro_RazonSocial: "Insumos Industriales del Sur"
    }
  },
  {
    _id: 8,
    Com_Id: 5,
    Pro_Id: null,
    Lot_Referencia: "LT-008",
    Lot_Ubicacion: "Almacen Ate A4",
    Lot_StockActual: 3,
    Lot_CostoUnitario: null,
    Componente: {
      Com_Id: 5,
      Com_Nombre: "Lubricante de husillo",
      Com_Marca: "Lubitex",
      Com_Modelo: "LH-32"
    }
  }
]);

db.DetalleMaterial.insertMany([
  {
    _id: 1,
    Int_Id: 1,
    Lot_Id: 3,
    Dma_Uso: "INVENTARIO_INICIAL",
    Dma_Cantidad: 1,
    Dma_CostoUnitarioAplicado: null
  },
  {
    _id: 2,
    Int_Id: 1,
    Lot_Id: 3,
    Dma_Uso: "CONSUMO",
    Dma_Cantidad: 1,
    Dma_CostoUnitarioAplicado: NumberDecimal("34.90")
  },
  {
    _id: 3,
    Int_Id: 3,
    Lot_Id: 4,
    Dma_Uso: "INVENTARIO_INICIAL",
    Dma_Cantidad: 1,
    Dma_CostoUnitarioAplicado: null
  },
  {
    _id: 4,
    Int_Id: 5,
    Lot_Id: 6,
    Dma_Uso: "INVENTARIO_INICIAL",
    Dma_Cantidad: 1,
    Dma_CostoUnitarioAplicado: null
  },
  {
    _id: 5,
    Int_Id: 6,
    Lot_Id: 7,
    Dma_Uso: "CONSUMO",
    Dma_Cantidad: 1,
    Dma_CostoUnitarioAplicado: NumberDecimal("42.50")
  }
]);

db.InstalacionComponente.insertMany([
  {
    _id: 1,
    Dma_Id: 1,
    Ins_NumeroSerie: "FV-H1-001",
    Ins_FechaInstalacion: ISODate("2026-06-01T09:00:00-05:00"),
    Ins_FechaRetiro: ISODate("2026-10-03T09:20:00-05:00"),
    Ins_HorasUsoAcumuladas: 2400,
    Ins_Condicion: "DESGASTADA"
  },
  {
    _id: 2,
    Dma_Id: 2,
    Ins_NumeroSerie: "FV-H1-002",
    Ins_FechaInstalacion: ISODate("2026-10-03T10:30:00-05:00"),
    Ins_FechaRetiro: null,
    Ins_HorasUsoAcumuladas: 0,
    Ins_Condicion: "OPERATIVA"
  },
  {
    _id: 3,
    Dma_Id: 3,
    Ins_NumeroSerie: "AE-T1-001",
    Ins_FechaInstalacion: ISODate("2024-05-10T10:00:00-05:00"),
    Ins_FechaRetiro: null,
    Ins_HorasUsoAcumuladas: 7200,
    Ins_Condicion: "OPERATIVA"
  },
  {
    _id: 4,
    Dma_Id: 4,
    Ins_NumeroSerie: "VC-M1-001",
    Ins_FechaInstalacion: ISODate("2024-04-12T08:30:00-05:00"),
    Ins_FechaRetiro: ISODate("2026-10-03T12:45:00-05:00"),
    Ins_HorasUsoAcumuladas: 8100,
    Ins_Condicion: "DEFECTUOSA"
  }
]);

db.ParoProduccion.insertMany([
  {
    _id: 1,
    Cas_Id: 1,
    Par_Motivo: "Paro por recalentamiento y espera del filtro",
    Par_EsProgramado: false,
    Par_EsperaRepuesto: true,
    Par_FechaHoraInicio: ISODate("2026-10-03T08:15:00-05:00"),
    Par_FechaHoraFin: ISODate("2026-10-03T11:15:00-05:00"),
    Par_CostoReproceso: NumberDecimal("140"),
    Par_CostoManoObra: NumberDecimal("180"),
    Par_CostoMaquina: NumberDecimal("320"),
    Par_CubiertoMaquila: false
  },
  {
    _id: 2,
    Cas_Id: 4,
    Par_Motivo: "Ajuste del acoplamiento del motor T1",
    Par_EsProgramado: false,
    Par_EsperaRepuesto: false,
    Par_FechaHoraInicio: ISODate("2026-10-03T09:45:00-05:00"),
    Par_FechaHoraFin: ISODate("2026-10-03T13:15:00-05:00"),
    Par_CostoReproceso: NumberDecimal("0"),
    Par_CostoManoObra: NumberDecimal("240"),
    Par_CostoMaquina: NumberDecimal("380"),
    Par_CubiertoMaquila: true
  },
  {
    _id: 3,
    Cas_Id: 5,
    Par_Motivo: "Pausa para revisar el control termico",
    Par_EsProgramado: false,
    Par_EsperaRepuesto: false,
    Par_FechaHoraInicio: ISODate("2026-10-03T11:30:00-05:00"),
    Par_FechaHoraFin: ISODate("2026-10-03T12:45:00-05:00"),
    Par_CostoReproceso: NumberDecimal("75"),
    Par_CostoManoObra: NumberDecimal("90"),
    Par_CostoMaquina: NumberDecimal("150"),
    Par_CubiertoMaquila: false
  },
  {
    _id: 4,
    Cas_Id: 6,
    Par_Motivo: "Paro por sobrepresion en la unidad de inyeccion",
    Par_EsProgramado: false,
    Par_EsperaRepuesto: false,
    Par_FechaHoraInicio: ISODate("2026-10-03T11:15:00-05:00"),
    Par_FechaHoraFin: null,
    Par_CostoReproceso: null,
    Par_CostoManoObra: null,
    Par_CostoMaquina: null,
    Par_CubiertoMaquila: true
  },
  {
    _id: 5,
    Cas_Id: 8,
    Par_Motivo: "Lubricacion programada del husillo H3",
    Par_EsProgramado: true,
    Par_EsperaRepuesto: false,
    Par_FechaHoraInicio: ISODate("2026-10-02T08:30:00-05:00"),
    Par_FechaHoraFin: ISODate("2026-10-02T10:30:00-05:00"),
    Par_CostoReproceso: NumberDecimal("0"),
    Par_CostoManoObra: NumberDecimal("110"),
    Par_CostoMaquina: NumberDecimal("130"),
    Par_CubiertoMaquila: false
  }
]);

db.ProduccionDiaria.insertMany([
  {
    _id: 1,
    Maq_Id: 1,
    Prd_Fecha: ISODate("2026-10-02T00:00:00Z"),
    Prd_UnidadesEstimadas: 1250,
    Prd_UnidadesTotales: 1200,
    Prd_UnidadesBuenas: 1185,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("20")
  },
  {
    _id: 2,
    Maq_Id: 1,
    Prd_Fecha: ISODate("2026-10-03T00:00:00Z"),
    Prd_UnidadesEstimadas: 1250,
    Prd_UnidadesTotales: 720,
    Prd_UnidadesBuenas: 685,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("20")
  },
  {
    _id: 3,
    Maq_Id: 3,
    Prd_Fecha: ISODate("2026-10-02T00:00:00Z"),
    Prd_UnidadesEstimadas: 700,
    Prd_UnidadesTotales: 675,
    Prd_UnidadesBuenas: 664,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("36")
  },
  {
    _id: 4,
    Maq_Id: 3,
    Prd_Fecha: ISODate("2026-10-03T00:00:00Z"),
    Prd_UnidadesEstimadas: 700,
    Prd_UnidadesTotales: 300,
    Prd_UnidadesBuenas: 275,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("36")
  },
  {
    _id: 5,
    Maq_Id: 4,
    Prd_Fecha: ISODate("2026-10-03T00:00:00Z"),
    Prd_UnidadesEstimadas: 680,
    Prd_UnidadesTotales: 0,
    Prd_UnidadesBuenas: 0,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("36")
  },
  {
    _id: 6,
    Maq_Id: 5,
    Prd_Fecha: ISODate("2026-10-02T00:00:00Z"),
    Prd_UnidadesEstimadas: 740,
    Prd_UnidadesTotales: 750,
    Prd_UnidadesBuenas: 742,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("35")
  },
  {
    _id: 7,
    Maq_Id: 5,
    Prd_Fecha: ISODate("2026-10-03T00:00:00Z"),
    Prd_UnidadesEstimadas: 740,
    Prd_UnidadesTotales: 525,
    Prd_UnidadesBuenas: 506,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("35")
  },
  {
    _id: 8,
    Maq_Id: 6,
    Prd_Fecha: ISODate("2026-10-02T00:00:00Z"),
    Prd_UnidadesEstimadas: 1200,
    Prd_UnidadesTotales: 930,
    Prd_UnidadesBuenas: 922,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("20")
  },
  {
    _id: 9,
    Maq_Id: 6,
    Prd_Fecha: ISODate("2026-10-03T00:00:00Z"),
    Prd_UnidadesEstimadas: 1200,
    Prd_UnidadesTotales: 1230,
    Prd_UnidadesBuenas: 1220,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("20")
  },
  {
    _id: 10,
    Maq_Id: 8,
    Prd_Fecha: ISODate("2026-10-02T00:00:00Z"),
    Prd_UnidadesEstimadas: 400,
    Prd_UnidadesTotales: 392,
    Prd_UnidadesBuenas: 380,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("65")
  },
  {
    _id: 11,
    Maq_Id: 8,
    Prd_Fecha: ISODate("2026-10-03T00:00:00Z"),
    Prd_UnidadesEstimadas: 400,
    Prd_UnidadesTotales: 155,
    Prd_UnidadesBuenas: 136,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("65")
  },
  {
    _id: 12,
    Maq_Id: 10,
    Prd_Fecha: ISODate("2026-10-03T00:00:00Z"),
    Prd_UnidadesEstimadas: 1800,
    Prd_UnidadesTotales: 1680,
    Prd_UnidadesBuenas: 1665,
    Prd_MinutosPlanificados: 480,
    Prd_CicloIdealSegundos: NumberDecimal("15")
  }
]);

db.PlanPreventivo.insertMany([
  {
    _id: 1,
    Maq_Id: 1,
    Pln_Tarea: "Inspeccionar filtro de ventilacion",
    Pln_Frecuencia: 30,
    Pln_Unidad: "DIAS",
    Pln_VigenteDesde: ISODate("2026-09-01T00:00:00Z"),
    Pln_VigenteHasta: null
  },
  {
    _id: 2,
    Maq_Id: 1,
    Pln_Tarea: "Medir vibracion del motor",
    Pln_Frecuencia: 500,
    Pln_Unidad: "HORAS",
    Pln_VigenteDesde: ISODate("2026-10-05T00:00:00Z"),
    Pln_VigenteHasta: null
  },
  {
    _id: 3,
    Maq_Id: 3,
    Pln_Tarea: "Alinear y revisar el acoplamiento",
    Pln_Frecuencia: 60,
    Pln_Unidad: "DIAS",
    Pln_VigenteDesde: ISODate("2026-10-05T00:00:00Z"),
    Pln_VigenteHasta: null
  },
  {
    _id: 4,
    Maq_Id: 5,
    Pln_Tarea: "Calibrar el control termico",
    Pln_Frecuencia: 90,
    Pln_Unidad: "DIAS",
    Pln_VigenteDesde: ISODate("2026-07-01T00:00:00Z"),
    Pln_VigenteHasta: ISODate("2026-09-30T00:00:00Z")
  },
  {
    _id: 5,
    Maq_Id: 5,
    Pln_Tarea: "Calibrar el control termico",
    Pln_Frecuencia: 60,
    Pln_Unidad: "DIAS",
    Pln_VigenteDesde: ISODate("2026-10-01T00:00:00Z"),
    Pln_VigenteHasta: null
  },
  {
    _id: 6,
    Maq_Id: 6,
    Pln_Tarea: "Lubricar el husillo",
    Pln_Frecuencia: 250,
    Pln_Unidad: "HORAS",
    Pln_VigenteDesde: ISODate("2026-09-01T00:00:00Z"),
    Pln_VigenteHasta: null
  },
  {
    _id: 7,
    Maq_Id: 8,
    Pln_Tarea: "Revisar la valvula de control",
    Pln_Frecuencia: 400,
    Pln_Unidad: "HORAS",
    Pln_VigenteDesde: ISODate("2026-10-15T00:00:00Z"),
    Pln_VigenteHasta: null
  },
  {
    _id: 8,
    Maq_Id: 9,
    Pln_Tarea: "Inspeccionar la unidad de inyeccion",
    Pln_Frecuencia: 30,
    Pln_Unidad: "DIAS",
    Pln_VigenteDesde: ISODate("2025-01-01T00:00:00Z"),
    Pln_VigenteHasta: ISODate("2025-12-31T00:00:00Z")
  }
]);

db.Usuario.insertMany([
  {
    _id: 1,
    Pla_Id: 1,
    Usu_Nombres: "Ana",
    Usu_ApellidoPat: "Torres",
    Usu_Correo: "ana.torres@example.com",
    Usu_Rol: "ANALISTA",
    Usu_ContrasenaHash: "ana23",
    Usu_Estado: "Activo"
  },
  {
    _id: 2,
    Pla_Id: 1,
    Usu_Nombres: "Diego",
    Usu_ApellidoPat: "Ruiz",
    Usu_Correo: "diego.ruiz@example.com",
    Usu_Rol: "TECNICO",
    Usu_ContrasenaHash: "die24",
    Usu_Estado: "Activo"
  },
  {
    _id: 3,
    Pla_Id: 1,
    Usu_Nombres: "Rosa",
    Usu_ApellidoPat: "Vega",
    Usu_Correo: "rosa.vega@example.com",
    Usu_Rol: "JEFE_MANTENIMIENTO",
    Usu_ContrasenaHash: "ros25",
    Usu_Estado: "Activo"
  },
  {
    _id: 4,
    Pla_Id: 2,
    Usu_Nombres: "Julia",
    Usu_ApellidoPat: "Paredes",
    Usu_Correo: "julia.paredes@example.com",
    Usu_Rol: "TECNICO",
    Usu_ContrasenaHash: "jul26",
    Usu_Estado: "Activo"
  },
  {
    _id: 5,
    Pla_Id: 3,
    Usu_Nombres: "Marco",
    Usu_ApellidoPat: "Flores",
    Usu_Correo: "marco.flores@example.com",
    Usu_Rol: "OPERARIO",
    Usu_ContrasenaHash: "mar27",
    Usu_Estado: "Activo"
  },
  {
    _id: 6,
    Pla_Id: 3,
    Usu_Nombres: "Carla",
    Usu_ApellidoPat: "Rojas",
    Usu_Correo: "carla.rojas@example.com",
    Usu_Rol: "ADMINISTRADOR",
    Usu_ContrasenaHash: "car28",
    Usu_Estado: "Activo"
  },
  {
    _id: 7,
    Pla_Id: 4,
    Usu_Nombres: "Luis",
    Usu_ApellidoPat: "Mendoza",
    Usu_Correo: "luis.mendoza@example.com",
    Usu_Rol: "ANALISTA",
    Usu_ContrasenaHash: "lui29",
    Usu_Estado: "Inactivo"
  }
]);

