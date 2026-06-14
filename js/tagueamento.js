// Preencha este arquivo com qualquer código que você necessite para realizar a
// coleta, desde a biblioteca analytics.js, gtag.js ou o snippet do Google Tag 
// Manager. No último caso, não é necessário implementar a tag <noscript>.
// O ambiente dispõe da jQuery 3.5.1, então caso deseje, poderá utilizá-la
// para fazer a sua coleta.
// Caso tenha alguma dúvida sobre o case, não hesite em entrar em contato.
document.addEventListener('DOMContentLoaded', function () { 

document.querySelector('.menu-lista-contato').addEventListener('click', function() {
    gtag('event', 'click', {
        page_location: window.location.href,
        element_name: 'entre_em_contato',
        element_group: 'menu'
    });
});

document.querySelector('.menu-lista-download').addEventListener('click', function() {
    gtag('event', 'file_download', {
        page_location: window.location.href,
        element_name: 'download_pdf',
        element_group: 'menu'
    });
});

document.querySelectorAll('.card-montadoras').forEach(function(card) {
    card.addEventListener('click', function() {
        gtag('event', 'click', {
            page_location: window.location.href,
            element_name: card.dataset.name.toLowerCase(),
            element_group: 'ver_mais'
        });
    });
});

if (window.location.href.includes('sobre')) { 
document.querySelector('.contato').addEventListener('input', function () {
    gtag('event', 'form_start', {
        page_location: window.location.href,
        form_id: "id_contato",
        form_name: "contato",
        form_destination: this.action
    });  
}, { once: true });

document.querySelector('.contato').addEventListener('submit', function () {
    gtag('event', 'form_submit', {
        page_location: window.location.href,
        form_id: "id_contato",
        form_name: "contato",
        form_destination: this.action,
        form_submit_text: document.querySelector('button[type="submit"]').innerText
    });  
}, { once: true });

(function googleFormValidation() {
    if(document.body.innerText.includes("Obrigado pelo seu contato!")) {
        gtag('event', 'view_form_success', {
            page_location: window.location.href,
            form_id: "id_contato",
            form_name: "contato",
        });
    }else {
      setTimeout(googleFormValidation, 500);
    }
    })()
}
});
