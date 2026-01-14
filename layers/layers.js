var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ADMINISTRASI_LN_25K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASI_LN_25K_1 = format_ADMINISTRASI_LN_25K_1.readFeatures(json_ADMINISTRASI_LN_25K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASI_LN_25K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASI_LN_25K_1.addFeatures(features_ADMINISTRASI_LN_25K_1);
var lyr_ADMINISTRASI_LN_25K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASI_LN_25K_1, 
                style: style_ADMINISTRASI_LN_25K_1,
                popuplayertitle: 'ADMINISTRASI_LN_25K',
                interactive: true,
                title: '<img src="styles/legend/ADMINISTRASI_LN_25K_1.png" /> ADMINISTRASI_LN_25K'
            });
var format_BatasKelurahan_2 = new ol.format.GeoJSON();
var features_BatasKelurahan_2 = format_BatasKelurahan_2.readFeatures(json_BatasKelurahan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKelurahan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKelurahan_2.addFeatures(features_BatasKelurahan_2);
var lyr_BatasKelurahan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKelurahan_2, 
                style: style_BatasKelurahan_2,
                popuplayertitle: 'Batas Kelurahan',
                interactive: true,
    title: 'Batas Kelurahan<br />\
    <img src="styles/legend/BatasKelurahan_2_0.png" /> Dinoyo<br />\
    <img src="styles/legend/BatasKelurahan_2_1.png" /> Ketawanggede<br />\
    <img src="styles/legend/BatasKelurahan_2_2.png" /> Merjosari<br />\
    <img src="styles/legend/BatasKelurahan_2_3.png" /> Tlogomas<br />\
    <img src="styles/legend/BatasKelurahan_2_4.png" /> <br />' });
var format_TPU_3 = new ol.format.GeoJSON();
var features_TPU_3 = format_TPU_3.readFeatures(json_TPU_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPU_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPU_3.addFeatures(features_TPU_3);
var lyr_TPU_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPU_3, 
                style: style_TPU_3,
                popuplayertitle: 'TPU',
                interactive: true,
                title: '<img src="styles/legend/TPU_3.png" /> TPU'
            });
var format_BatasFasum_4 = new ol.format.GeoJSON();
var features_BatasFasum_4 = format_BatasFasum_4.readFeatures(json_BatasFasum_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasFasum_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasFasum_4.addFeatures(features_BatasFasum_4);
var lyr_BatasFasum_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasFasum_4, 
                style: style_BatasFasum_4,
                popuplayertitle: 'Batas Fasum',
                interactive: true,
                title: '<img src="styles/legend/BatasFasum_4.png" /> Batas Fasum'
            });
var format_BatasLahanTerbukaHijau_5 = new ol.format.GeoJSON();
var features_BatasLahanTerbukaHijau_5 = format_BatasLahanTerbukaHijau_5.readFeatures(json_BatasLahanTerbukaHijau_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasLahanTerbukaHijau_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasLahanTerbukaHijau_5.addFeatures(features_BatasLahanTerbukaHijau_5);
var lyr_BatasLahanTerbukaHijau_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasLahanTerbukaHijau_5, 
                style: style_BatasLahanTerbukaHijau_5,
                popuplayertitle: 'Batas Lahan Terbuka Hijau',
                interactive: true,
                title: '<img src="styles/legend/BatasLahanTerbukaHijau_5.png" /> Batas Lahan Terbuka Hijau'
            });
var format_BatasPemukiman_6 = new ol.format.GeoJSON();
var features_BatasPemukiman_6 = format_BatasPemukiman_6.readFeatures(json_BatasPemukiman_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasPemukiman_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasPemukiman_6.addFeatures(features_BatasPemukiman_6);
var lyr_BatasPemukiman_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasPemukiman_6, 
                style: style_BatasPemukiman_6,
                popuplayertitle: 'Batas Pemukiman',
                interactive: true,
                title: '<img src="styles/legend/BatasPemukiman_6.png" /> Batas Pemukiman'
            });
var format_Sungai_7 = new ol.format.GeoJSON();
var features_Sungai_7 = format_Sungai_7.readFeatures(json_Sungai_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_7.addFeatures(features_Sungai_7);
var lyr_Sungai_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_7, 
                style: style_Sungai_7,
                popuplayertitle: 'Sungai',
                interactive: true,
                title: '<img src="styles/legend/Sungai_7.png" /> Sungai'
            });
var format_JalanKomplek_Perumahan_8 = new ol.format.GeoJSON();
var features_JalanKomplek_Perumahan_8 = format_JalanKomplek_Perumahan_8.readFeatures(json_JalanKomplek_Perumahan_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKomplek_Perumahan_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKomplek_Perumahan_8.addFeatures(features_JalanKomplek_Perumahan_8);
var lyr_JalanKomplek_Perumahan_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKomplek_Perumahan_8, 
                style: style_JalanKomplek_Perumahan_8,
                popuplayertitle: 'Jalan Komplek_Perumahan',
                interactive: true,
                title: '<img src="styles/legend/JalanKomplek_Perumahan_8.png" /> Jalan Komplek_Perumahan'
            });
var format_JalanRaya_9 = new ol.format.GeoJSON();
var features_JalanRaya_9 = format_JalanRaya_9.readFeatures(json_JalanRaya_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRaya_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRaya_9.addFeatures(features_JalanRaya_9);
var lyr_JalanRaya_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRaya_9, 
                style: style_JalanRaya_9,
                popuplayertitle: 'Jalan Raya',
                interactive: true,
                title: '<img src="styles/legend/JalanRaya_9.png" /> Jalan Raya'
            });
var format_JalanLokal_10 = new ol.format.GeoJSON();
var features_JalanLokal_10 = format_JalanLokal_10.readFeatures(json_JalanLokal_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanLokal_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanLokal_10.addFeatures(features_JalanLokal_10);
var lyr_JalanLokal_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanLokal_10, 
                style: style_JalanLokal_10,
                popuplayertitle: 'Jalan Lokal',
                interactive: true,
                title: '<img src="styles/legend/JalanLokal_10.png" /> Jalan Lokal'
            });
var format_JalanGang_11 = new ol.format.GeoJSON();
var features_JalanGang_11 = format_JalanGang_11.readFeatures(json_JalanGang_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanGang_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanGang_11.addFeatures(features_JalanGang_11);
var lyr_JalanGang_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanGang_11, 
                style: style_JalanGang_11,
                popuplayertitle: 'Jalan Gang',
                interactive: true,
                title: '<img src="styles/legend/JalanGang_11.png" /> Jalan Gang'
            });
var format_FasilitasPendidikan_12 = new ol.format.GeoJSON();
var features_FasilitasPendidikan_12 = format_FasilitasPendidikan_12.readFeatures(json_FasilitasPendidikan_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FasilitasPendidikan_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FasilitasPendidikan_12.addFeatures(features_FasilitasPendidikan_12);
var lyr_FasilitasPendidikan_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FasilitasPendidikan_12, 
                style: style_FasilitasPendidikan_12,
                popuplayertitle: 'Fasilitas Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/FasilitasPendidikan_12.png" /> Fasilitas Pendidikan'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ADMINISTRASI_LN_25K_1.setVisible(true);lyr_BatasKelurahan_2.setVisible(true);lyr_TPU_3.setVisible(true);lyr_BatasFasum_4.setVisible(true);lyr_BatasLahanTerbukaHijau_5.setVisible(true);lyr_BatasPemukiman_6.setVisible(true);lyr_Sungai_7.setVisible(true);lyr_JalanKomplek_Perumahan_8.setVisible(true);lyr_JalanRaya_9.setVisible(true);lyr_JalanLokal_10.setVisible(true);lyr_JalanGang_11.setVisible(true);lyr_FasilitasPendidikan_12.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ADMINISTRASI_LN_25K_1,lyr_BatasKelurahan_2,lyr_TPU_3,lyr_BatasFasum_4,lyr_BatasLahanTerbukaHijau_5,lyr_BatasPemukiman_6,lyr_Sungai_7,lyr_JalanKomplek_Perumahan_8,lyr_JalanRaya_9,lyr_JalanLokal_10,lyr_JalanGang_11,lyr_FasilitasPendidikan_12];
lyr_ADMINISTRASI_LN_25K_1.set('fieldAliases', {'KARKTR': 'KARKTR', 'STSBTS': 'STSBTS', 'FCODE': 'FCODE', 'KELAS': 'KELAS', 'UUPP': 'UUPP', 'LOKASI': 'LOKASI', 'REMARK': 'REMARK', 'NAMOBJ': 'NAMOBJ', 'ADMIN1': 'ADMIN1', 'ADMIN2': 'ADMIN2', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'WAKLD1': 'WAKLD1', 'WAKLD2': 'WAKLD2', 'WADKC1': 'WADKC1', 'WADKC2': 'WADKC2', 'WAKBK1': 'WAKBK1', 'WAKBK2': 'WAKBK2', 'WAPRO1': 'WAPRO1', 'WAPRO2': 'WAPRO2', 'TIPTBT': 'TIPTBT', 'PJGBTS': 'PJGBTS', 'KLBADM': 'KLBADM', 'TIPLOK': 'TIPLOK', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_BatasKelurahan_2.set('fieldAliases', {'id': 'id', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', 'ha': 'ha', });
lyr_TPU_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas': 'Luas', 'Alamat': 'Alamat', 'ha': 'ha', });
lyr_BatasFasum_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas': 'Luas', 'Alamat': 'Alamat', 'ha': 'ha', });
lyr_BatasLahanTerbukaHijau_5.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Alamat': 'Alamat', 'Luas': 'Luas', 'ha': 'ha', });
lyr_BatasPemukiman_6.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas': 'Luas', 'ha': 'ha', });
lyr_Sungai_7.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang': 'Panjang', 'km': 'km', });
lyr_JalanKomplek_Perumahan_8.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang': 'Panjang', 'km': 'km', });
lyr_JalanRaya_9.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang': 'Panjang', 'km': 'km', });
lyr_JalanLokal_10.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang': 'Panjang', 'km': 'km', });
lyr_JalanGang_11.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang': 'Panjang', 'km': 'km', });
lyr_FasilitasPendidikan_12.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Tingkat': 'Tingkat', 'Alamat': 'Alamat', 'Site': 'Site', 'No.Telp': 'No.Telp', });
lyr_ADMINISTRASI_LN_25K_1.set('fieldImages', {'KARKTR': '', 'STSBTS': '', 'FCODE': '', 'KELAS': '', 'UUPP': '', 'LOKASI': '', 'REMARK': '', 'NAMOBJ': '', 'ADMIN1': '', 'ADMIN2': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'WAKLD1': '', 'WAKLD2': '', 'WADKC1': '', 'WADKC2': '', 'WAKBK1': '', 'WAKBK2': '', 'WAPRO1': '', 'WAPRO2': '', 'TIPTBT': '', 'PJGBTS': '', 'KLBADM': '', 'TIPLOK': '', 'SHAPE_Leng': '', });
lyr_BatasKelurahan_2.set('fieldImages', {'id': '', 'Kelurahan': '', 'Luas': '', 'ha': '', });
lyr_TPU_3.set('fieldImages', {'id': '', 'Nama': '', 'Luas': '', 'Alamat': '', 'ha': '', });
lyr_BatasFasum_4.set('fieldImages', {'id': '', 'Nama': '', 'Luas': '', 'Alamat': '', 'ha': '', });
lyr_BatasLahanTerbukaHijau_5.set('fieldImages', {'id': '', 'Nama': '', 'Alamat': '', 'Luas': '', 'ha': '', });
lyr_BatasPemukiman_6.set('fieldImages', {'id': '', 'Nama': '', 'Luas': '', 'ha': '', });
lyr_Sungai_7.set('fieldImages', {'id': '', 'Nama': '', 'Panjang': '', 'km': '', });
lyr_JalanKomplek_Perumahan_8.set('fieldImages', {'id': '', 'Nama': '', 'Panjang': '', 'km': '', });
lyr_JalanRaya_9.set('fieldImages', {'id': '', 'Nama': '', 'Panjang': '', 'km': '', });
lyr_JalanLokal_10.set('fieldImages', {'id': '', 'Nama': '', 'Panjang': '', 'km': '', });
lyr_JalanGang_11.set('fieldImages', {'id': '', 'Nama': '', 'Panjang': '', 'km': '', });
lyr_FasilitasPendidikan_12.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Tingkat': 'TextEdit', 'Alamat': 'TextEdit', 'Site': 'TextEdit', 'No.Telp': 'TextEdit', });
lyr_ADMINISTRASI_LN_25K_1.set('fieldLabels', {'KARKTR': 'no label', 'STSBTS': 'no label', 'FCODE': 'no label', 'KELAS': 'no label', 'UUPP': 'no label', 'LOKASI': 'no label', 'REMARK': 'no label', 'NAMOBJ': 'no label', 'ADMIN1': 'no label', 'ADMIN2': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'WAKLD1': 'no label', 'WAKLD2': 'no label', 'WADKC1': 'no label', 'WADKC2': 'no label', 'WAKBK1': 'no label', 'WAKBK2': 'no label', 'WAPRO1': 'no label', 'WAPRO2': 'no label', 'TIPTBT': 'no label', 'PJGBTS': 'no label', 'KLBADM': 'no label', 'TIPLOK': 'no label', 'SHAPE_Leng': 'no label', });
lyr_BatasKelurahan_2.set('fieldLabels', {'id': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', 'ha': 'no label', });
lyr_TPU_3.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Luas': 'no label', 'Alamat': 'no label', 'ha': 'no label', });
lyr_BatasFasum_4.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Luas': 'no label', 'Alamat': 'no label', 'ha': 'no label', });
lyr_BatasLahanTerbukaHijau_5.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Alamat': 'no label', 'Luas': 'no label', 'ha': 'no label', });
lyr_BatasPemukiman_6.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Luas': 'no label', 'ha': 'no label', });
lyr_Sungai_7.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang': 'no label', 'km': 'no label', });
lyr_JalanKomplek_Perumahan_8.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang': 'no label', 'km': 'no label', });
lyr_JalanRaya_9.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang': 'no label', 'km': 'no label', });
lyr_JalanLokal_10.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang': 'no label', 'km': 'no label', });
lyr_JalanGang_11.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang': 'no label', 'km': 'no label', });
lyr_FasilitasPendidikan_12.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Tingkat': 'no label', 'Alamat': 'no label', 'Site': 'no label', 'No.Telp': 'no label', });
lyr_FasilitasPendidikan_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});