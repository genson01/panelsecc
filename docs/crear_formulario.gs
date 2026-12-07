function crearFormularioPanelsecc() {
  var f = FormApp.create('Panelsecc · Tu página web');
  f.setDescription(
    '¡Hola! Con estas respuestas terminamos de armar tu página web. ' +
    'Tu logo, tus colores, tu Instagram y tus productos ya los tenemos: acá van solo los datos que nos faltan.\n\n' +
    'Lleva unos 5 minutos. Solo el WhatsApp es obligatorio; si alguna pregunta no aplica, dejala en blanco. ' +
    'Las fotos de trabajos y productos mandalas por WhatsApp.');
  f.setConfirmationMessage('¡Gracias! Ya nos llegaron tus respuestas. Si querés cambiar algo, podés editarlas con el enlace de abajo.');
  f.setAllowResponseEdits(true);
  f.setProgressBar(true);
  f.setCollectEmail(false);

  f.addSectionHeaderItem().setTitle('1. Contacto y local').setHelpText('Estos datos van a aparecer en la web.');
  f.addTextItem().setTitle('Número de WhatsApp para recibir las consultas de la web')
    .setHelpText('Con código de área, ej: 2266 15 123456').setRequired(true);
  f.addTextItem().setTitle('Email para recibir los pedidos de presupuesto de la web');
  f.addParagraphTextItem().setTitle('Días y horarios de atención del local')
    .setHelpText('Ej: lunes a viernes 9 a 13 y 16 a 20, sábados 9 a 13');
  f.addCheckboxItem().setTitle('¿En qué zonas trabajás?')
    .setChoiceValues(['Balcarce', 'Mar del Plata', 'Tandil', 'Necochea', 'Lobería', 'Otamendi / Miramar', 'Envío material a todo el país'])
    .showOtherOption(true);

  f.addPageBreakItem().setTitle('2. Productos y servicio');
  f.addMultipleChoiceItem().setTitle('¿Qué hacés?')
    .setChoiceValues(['Vendo el material y también lo instalo', 'Solo vendo el material', 'Solo instalo'])
    .showOtherOption(true);
  f.addCheckboxItem().setTitle('¿Qué productos querés mostrar en la web?')
    .setChoiceValues(['Placas antihumedad de PVC', 'Placas autoadhesivas', 'Cielorrasos', 'Pisos SPC', 'Piedras / revestimiento símil piedra', 'Símil madera / listones', 'Zócalos, perfiles y terminaciones', 'Adhesivos y accesorios'])
    .showOtherOption(true);
  f.addParagraphTextItem().setTitle('¿Cuáles son los 3 productos o servicios que más querés vender? En orden')
    .setHelpText('Estos van a ir primero y más grandes en la página.');
  f.addMultipleChoiceItem().setTitle('¿Querés mostrar precios en la web?')
    .setChoiceValues(['Sí, con el precio de cada producto', 'Solo "desde $..." como referencia', 'No, que consulten por WhatsApp']);
  f.addCheckboxItem().setTitle('Formas de pago que aceptás')
    .setChoiceValues(['Efectivo', 'Transferencia', 'Mercado Pago', 'Tarjeta de débito', 'Tarjeta de crédito', 'Cuotas sin interés'])
    .showOtherOption(true);
  f.addParagraphTextItem().setTitle('¿Cómo funciona el "presupuesto sin cargo"?')
    .setHelpText('Ej: ¿vas a medir a domicilio o alcanza con fotos y medidas por WhatsApp? ¿En cuánto tiempo lo pasás?');
  f.addParagraphTextItem().setTitle('¿Qué cubre la garantía escrita de 10 años?');

  f.addPageBreakItem().setTitle('3. Para terminar');
  f.addParagraphTextItem().setTitle('En 2 o 3 frases: ¿por qué un cliente debería elegirte a vos?')
    .setHelpText('Escribilo como se lo dirías a alguien en el local. Lo usamos para el título principal de la web.');
  f.addParagraphTextItem().setTitle('¿Qué te preguntan siempre los clientes antes de comprar? Y qué les respondés')
    .setHelpText('Ej: "¿sirve para humedad de cimientos?", "¿cuánto tarda la instalación?", "¿va en baños?"');
  f.addParagraphTextItem().setTitle('¿Tenés 2 o 3 clientes contentos que puedan dar una frase para la web? (opcional)')
    .setHelpText('Nombre, ciudad y qué dijeron. Un mensaje lindo de WhatsApp también sirve, con su permiso.');
  f.addTextItem().setTitle('¿Qué nombre te gustaría para la dirección de la web?')
    .setHelpText('Ej: panelsecc.com.ar o panelseccbalcarce.com.ar. Revisamos cuál está libre.');
  f.addParagraphTextItem().setTitle('¿Algo más que quieras que tengamos en cuenta?');

  var ss = SpreadsheetApp.create('Panelsecc · Respuestas del formulario');
  f.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  try { f.setPublished(true); } catch (e) {}

  var url = f.getPublishedUrl();
  var corto = url;
  try { corto = f.shortenFormUrl(url); } catch (e) {}
  Logger.log('LINK PARA EL CLIENTE: ' + corto);
  Logger.log('EDITAR FORMULARIO: ' + f.getEditUrl());
  Logger.log('PLANILLA DE RESPUESTAS: ' + ss.getUrl());
}
