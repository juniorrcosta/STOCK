
let I18N = I18N_PT;
function setLang(lang) { I18N = (lang === 'en-US') ? I18N_EN : I18N_PT; $('[data-i18n]').each(function () { const k = $(this).attr('data-i18n'); if (I18N[k]) $(this).text(I18N[k]); }); }
