import type { Dictionary } from "./en";

// Estonian. Keep the same keys as en.ts; the owner's notices are translated faithfully.
export const et: Dictionary = {
  meta: {
    siteTitle: "Sweet Tallinn — Pärsia kondiitrikunsti portfoolio",
    siteDescription:
      "Sweet Tallinn on isiklik loominguline projekt ja portfoolio Tallinnast, mis tutvustab Pärsiast inspireeritud küpsetisi ja kondiitriloomingut.",
  },
  nav: {
    home: "Avaleht",
    collection: "Kollektsioon",
    story: "Meie lugu",
    contact: "Kontakt",
    interest: "Avasta ja hääleta",
    openMenu: "Ava menüü",
    closeMenu: "Sulge menüü",
    main: "Peamenüü",
    more: "Veel",
    mobile: "Menüü",
    language: "Keel",
  },
  brand: {
    tagline: "Kondiitrikunst · Tallinn",
  },
  errors: {
    notFoundTitle: "Lehte ei leitud",
    notFoundBody: "Otsitud lehte ei ole olemas või on see teisaldatud.",
    home: "Avalehele",
    failedTitle: "Lehe laadimine ebaõnnestus",
    failedBody: "Meie poolel läks midagi valesti. Proovige lehte värskendada või minge tagasi avalehele.",
    retry: "Proovi uuesti",
  },
  common: {
    exploreCollection: "Avasta meie kollektsiooni",
    followOnInstagram: "Jälgi Instagramis",
  },
  home: {
    heroEyebrow: "Pärsia kondiitrikunst · Tallinn",
    heroTitle: "Pärsia pärandi maitse.",
    heroIntro:
      "Käsitsi valminud Pärsia maiustused – traditsioonist inspireeritud, kaasaegse puudutusega.",
    heroImageAlt:
      "Pärsia kookosebaklava käsitsi maalitud taldrikul, kauss qottab'idega ning safrani-pistaatsiakook elevandiluukarva linasel laudlinal, kõrval pistaatsiapähklid, safraniniidid, tee ja mandliõied pehmes päevavalguses",
    ingredients: ["Safran", "Pistaatsia", "Roosivesi"],
    featuredEyebrow: "Kollektsioon",
    featuredTitle: "Meie käekiri",
    featuredIntro: "Valik varasemast loomingust – igaüks käsitsi valmistatud.",
    viewAll: "Vaata kogu kollektsiooni",
    storyEyebrow: "Meie lugu",
    storyTitle: "Sweet Tallinn sai alguse koduigatsusest",
    storyBody:
      "Sellest, mis algas soovist tunda end kodule lähemal, kasvas väike unistus: viia ehtsate Pärsia maiustuste maitse teiste inimeste kodudesse.",
    storyLink: "Loe meie lugu",
    interestEyebrow: "Teie arvamus",
    interestCta: "Jaga oma soovinimekirja",
  },
  collection: {
    title: "Meie kollektsioon",
    metaDescription:
      "Sweet Tallinna portfoolio: traditsioonilised Pärsia maiustused, baklava, koogid, juustukoogid ja leib – varasem looming inspiratsiooniks.",
    eyebrow: "Portfoolio",
    intro:
      "Traditsioonilised Pärsia maiustused, baklava, koogid, juustukoogid ja leib – pildikataloog varasemast loomingust, igaüks käsitsi valmistatud.",
    emptyCategory: "Hooajalist loomingut jagame Instagramis.",
    categories: "Kategooriad",
  },
  product: {
    story: "Lugu",
    ingredients: "Peamised koostisosad",
    flavor: "Maitseprofiil",
    photoSoon: "Foto on tulekul",
    gallery: {
      open: "Vaata suuremalt",
      title: "Fotod",
      close: "Sulge",
      previous: "Eelmine foto",
      next: "Järgmine foto",
      count: "{current} / {total}",
    },
    metaFallback: "Varasem looming Sweet Tallinna portfooliost, käsitsi valmistatud Tallinnas.",
    back: "Tagasi kollektsiooni",
    more: "Veel kollektsioonist",
    notFoundTitle: "Seda maiustust me ei leidnud",
    notFoundBody: "Heitke pilk ülejäänud kollektsioonile.",
  },
  story: {
    title: "Meie lugu",
    metaDescription:
      "Igal maiustusel on oma lugu ja Sweet Tallinn sai alguse koduigatsusest: emalt ja vanaemalt õpitud Pärsia küpsetuskunst ning ühe loomingulise portfoolio lugu Tallinnas.",
    eyebrow: "Meie lugu",
    heading: "Igal maiustusel on oma lugu ja Sweet Tallinn sai alguse koduigatsusest.",
    paragraphs: [
      "Sweet Tallinn sündis 26-aastase naise südamest, kes leidis hiljuti endale uue kodu Tallinnas.",
      "Küpsetamine ei ole tema jaoks kunagi olnud pelgalt retseptid. See on miski, millega ta üles kasvas ning mida ta õppis armastuse ja kirega oma emalt ja vanaemalt.",
      "Iga lõhn, iga koostisosa ja iga traditsiooniline retsept kandis endas mälestusi perest, lapsepõlvest ja kodust.",
      "Uude riiki kolimine tähendas paljude nende tuttavate hetkede mahajätmist. Ja kusagil koduigatsuse ja uue alguse vahel sündiski Sweet Tallinn.",
      "Sellest, mis algas soovist tunda end kodule lähemal, kasvas väike unistus: viia ehtsate Pärsia maiustuste maitse teiste inimeste kodudesse.",
    ],
    storyImageAlt:
      "Pärsia miniatuurmaal aiast muusikute, purskkaevu, küpresside ja sinise kupliga paleega",
    heritage: {
      eyebrow: "Pärand",
      title: "Väike tükike Pärsia pärandit",
      paragraphs: [
        "Pärsia maiustused on enamat kui magustoidud. Need on osa rikkalikust kulinaarsest pärandist, mida on põlvest põlve kujundanud traditsioonid, külalislahkus ja meisterlikkus.",
        "Safrani kuldsest aroomist ja roosivee õrnast lõhnast pistaatsiapähklite rikkalikkuse ja hoolikalt valitud koostisosadeni – iga maitse jutustab oma loo.",
        "Sweet Tallinnas kohtuvad need traditsioonid kaasaegse puudutusega, hoides elus ehtsa Pärsia küpsetuskunsti hinge.",
      ],
    },
    ingredients: [
      {
        name: "Safran",
        body: "Safran annab kuldse värvi ja sooja, meekarva sügavuse.",
        alt: "Safraniniidid väikeses messingkausis safranitõmmise klaasi kõrval",
      },
      {
        name: "Pistaatsia",
        body: "Pistaatsia lisab rikkalikkust ja pehmet rohelist tooni.",
        alt: "Kooritud pistaatsiapähklid kreemikas keraamilises kausis",
      },
      {
        name: "Roosivesi",
        body: "Roosivesi – golab – lisab lillelise noodi, mis teeb Pärsia maiustuse äratuntavaks.",
        alt: "Kuivatatud roosinupud ja kroonlehed väikese roosiveepudeli kõrval",
      },
    ],
    craft: {
      eyebrow: "Traditsioon ja käsitöö",
      notes: [
        {
          title: "Magusa traditsioon",
          body: "Pärsia kodudes on maiustused tervituse keel. Neid pakutakse külalistele tee kõrvale, jagatakse pidupäevadel ja viiakse kingituseks. Retseptid on vanad ja nõuavad aega: taigen puhkab, pähklid jahvatatakse värskelt ja siirupid lõhnastatakse käsitsi.",
        },
        {
          title: "Käsitsi ja väikestes kogustes",
          body: "Kõik siin näidatu valmis koduköögis ja väikestes kogustes. Iga tükk vormiti, täideti ja viimistleti käsitsi.",
        },
        {
          title: "Kaasaegne puudutus",
          body: "Traditsiooniliste maiustuste kõrval on kollektsioonis kooke ja eriloomingut, mis toovad samad maitsed euroopalikumasse vormi – Pärsia pärandi ja Tallinna vaikse elegantsi kohtumine.",
        },
      ],
      photoCaption: "Sweet Tallinna köögist",
    },
    dream: {
      title: "Meie magusaim unistus",
      body: "Kui mõni meie looming toob kellegi päeva tuttava maitse, kauni mälestuse või kas või pisut kodutunnet, on see kõige ilusam tasu.",
      closing: "Sest mõnikord on kodu maitse kõige ilusam kingitus, mida jagada.",
    },
    cta: "Vaata kollektsiooni",
    // The owner's notice, translated faithfully: do not edit without her say-so.
    note: {
      title: "Märkus Sweet Tallinna kohta",
      paragraphs: [
        "Sweet Tallinn on praegu esitletud isikliku loomingulise projekti ja portfooliona, mis tutvustab Pärsiast inspireeritud küpsetiste, kondiitriloomingu ja kulinaarse kunsti kollektsiooni.",
        "Sellel veebilehel näidatud tooted on näited varasemast tööst ning need on välja pandud üksnes inspiratsiooniks ja portfoolio eesmärgil.",
        "Praegu ei tegutse Sweet Tallinn toidukäitlemisettevõttena. Ühtegi toodet ei pakuta praegu müügiks ning see veebileht ei võta vastu tellimusi ega makseid.",
        "Aitäh, et külastasite meid ja olete osa Sweet Tallinna loost.",
      ],
    },
  },
  contact: {
    title: "Kontakt",
    metaDescription:
      "Jälgige Sweet Tallinna Instagramis, et näha Pärsiast inspireeritud küpsetisi, kondiitriloomingut ja köögitaguseid hetki.",
    eyebrow: "Kontakt",
    heading: "Jälgi Sweet Tallinna lugu",
    intro:
      "Sweet Tallinn jagab oma küpsetisi ja loomingulist tööd Instagramis. Jälgige meid, et näha portfooliost rohkem.",
    instagram: "Instagram",
    instagramNote: "Kondiitrilooming, Pärsia maitsed ja köögitagused hetked.",
    location: "Asukoht",
  },
  instagram: {
    eyebrow: "Instagram",
    title: "Meie köögist",
    body: "Kondiitrilooming ja köögitagused hetked.",
  },
  footer: {
    tagline: "Pärsiast inspireeritud küpsetised ja kondiitrilooming Tallinnast.",
    // The owner's notice, translated faithfully: do not edit without her say-so.
    notice:
      "Sweet Tallinn on praegu loominguline portfoolio ja brändi esitlus. Tooted on välja pandud üksnes portfoolio eesmärgil ja neid ei ole võimalik osta.",
    explore: "Avasta",
    connect: "Ühendus",
    rights: "Kõik õigused kaitstud.",
    privacy: "Privaatsuspoliitika",
    ownerSignIn: "Omaniku sisselogimine",
    dashboard: "Töölaud",
  },
  // Market research only: this page measures interest and never takes orders.
  interest: {
    title: "Aidake meil kujundada Sweet Tallinna",
    metaDescription:
      "Pärsia maitsed, mis võivad kunagi Tallinna jõuda. Öelge meile, millist Pärsiast inspireeritud loomingut soovite näha. Ainult huvi kaardistamine: ei tellimusi ega makseid.",
    eyebrow: "Turu-uuring",
    subtitle:
      "Pärsia maitsed, mis võivad kunagi Tallinna jõuda. Öelge meile, millist loomingut soovite näha.",
    intro:
      "Uurime võimalust tuua Sweet Tallinn tagasi. Teie tagasiside aitab meil mõista, milline Pärsiast inspireeritud looming Tallinna inimesi kõige rohkem huvitaks.",
    notice:
      "Sweet Tallinn on praegu loominguline portfoolio ja turu-uuringu projekt. Ühtegi toodet ei pakuta praegu müügiks. See leht ei võta vastu tellimusi, broneeringuid ega makseid. Teie valikud aitavad meil üksnes mõista klientide huvi ega taga toodete saadavust tulevikus.",
    noticeLabel: "Palun pange tähele",
    step1: "Teie soovinimekiri",
    wishlistTitle: "Millist loomingut soovite näha?",
    wishlistHint: "Valige nii palju, kui soovite. See on üksnes huvi väljendamine.",
    add: "Olen huvitatud",
    added: "Lisatud minu soovinimekirja",
    selectedNone: "Teie soovinimekirjas ei ole veel midagi.",
    selectedOne: "1 looming teie soovinimekirjas",
    selectedMany: "{count} loomingut teie soovinimekirjas",
    step2: "Lühike küsitlus",
    surveyTitle: "Kolm kiiret küsimust",
    surveyHint: "Vabatahtlik – vastake nii paljudele küsimustele, kui soovite.",
    questions: {
      frequency: {
        label: "Kui sageli kaaluksite Pärsia maiustuste ostmist?",
        options: {
          monthly: "Kord kuus",
          special_occasions: "Erilisteks puhkudeks",
          few_times_a_year: "Mõned korrad aastas",
          just_curious: "Tunnen toodete vastu lihtsalt huvi",
        },
      },
      priceRange: {
        label: "Milline hinnavahemik tunduks esindusliku Pärsia maiustustekarbi puhul mõistlik?",
        options: {
          "15_25": "15–25 €",
          "25_35": "25–35 €",
          "35_45": "35–45 €",
          "45_55": "45–55 €",
          over_55: "Üle 55 €",
          not_sure: "Ei oska öelda",
        },
      },
      location: {
        label: "Kus te asute?",
        options: {
          tallinn: "Tallinn",
          tartu: "Tartu",
          elsewhere_estonia: "Mujal Eestis",
          europe: "Mõnes teises Euroopa linnas",
          world: "Mujal maailmas",
        },
      },
    },
    submit: "Jaga minu soovinimekirja",
    submitting: "Saadan…",
    needSelection: "Palun valige esmalt vähemalt üks looming.",
    error: "Teie tagasisidet ei õnnestunud salvestada. Palun proovige uuesti.",
    successTitle: "Aitäh – teie tagasiside on kätte saadud",
    successBody:
      "Teie valikud aitavad meil mõista, mida Tallinna inimesed näha sooviksid. See oli üksnes tagasiside – midagi ei ole tellitud ega makstud.",
    again: "Jaga teisi vastuseid",
    waitlist: {
      step: "Püsime ühenduses",
      title: "Kas soovite meilt kuulda, kui Sweet Tallinn tulevikus avatakse?",
      hint: "Vabatahtlik. Soovinimekirja saab jagada ka e-posti aadressi jätmata.",
      emailLabel: "E-posti aadress",
      emailPlaceholder: "teie@naide.ee",
      consent:
        "Olen nõus saama aeg-ajalt e-kirju Sweet Tallinna võimaliku tulevase avamise kohta. Mõistan, et võin oma nõusoleku igal ajal tagasi võtta.",
      submit: "Hoidke mind kursis",
      submitting: "Salvestan…",
      invalidEmail: "Palun sisestage kehtiv e-posti aadress.",
      needConsent: "Palun märkige ruut, et nõustuda e-kirjade saamisega.",
      error: "Teie e-posti aadressi ei õnnestunud salvestada. Palun proovige uuesti.",
      success: "Aitäh – anname teile teada, kui Sweet Tallinn avatakse.",
    },
    privacyLead: "Kuidas teie andmeid käsitletakse, saate lugeda siit:",
  },
  signIn: {
    title: "Omaniku sisselogimine",
    metaDescription: "Sweet Tallinna veebilehe haldaja sisselogimine.",
    intro: "See ala on mõeldud veebilehe haldajale. Külastajad ei vaja kunagi kontot.",
    signIn: "Logi sisse",
    signUp: "Loo konto",
    failed: "Sisselogimine ei õnnestunud.",
    denied: "Sellel kontol puudub juurdepääs.",
    tryAgain: "Palun proovige uuesti.",
  },
  dashboard: {
    title: "Huvi ülevaade",
    intro: "Tegelikud vastused lehelt „Aidake meil kujundada Sweet Tallinna“.",
    loading: "Laadin tulemusi…",
    error: "Tulemusi ei õnnestunud laadida.",
    retry: "Proovi uuesti",
    signedInAs: "Sisse logitud:",
    account: "Halda kontot",
    signOut: "Logi välja",
    noAccessTitle: "See konto ei ole haldaja konto",
    noAccessBody:
      "Neid tulemusi näeb ainult veebilehe haldaja. Kui see on teie konto, paluge sellele haldajaõigused anda.",
    accountId: "Konto ID",
    stats: {
      visitors: "Lehe külastajad",
      submissions: "Jagatud soovinimekirjad",
      conversion: "Vastanud külastajad",
      surveys: "Täidetud küsitlused",
      waitlist: "Ootenimekirjaga liitunud",
    },
    visitorsNote: "Uuringulehe külastused, loetud üks kord brauseriseansi kohta.",
    products: "Populaarseim looming",
    productsNote: "Inimeste arv, kes iga loomingu valisid.",
    people: "{count} inimest",
    frequency: "Eelistatud ostusagedus",
    priceRange: "Eelistatud hinnavahemikud",
    location: "Vastajate asukoht",
    noAnswers: "Vastuseid veel ei ole.",
    empty: "Vastuseid veel ei ole. Tulemused ilmuvad siia kohe, kui külastajad oma soovinimekirja jagavad.",
    waitlistTitle: "E-posti ootenimekiri",
    waitlistNote:
      "Inimesed, kes nõustusid saama avamisteateid. Eemaldage aadress, kui keegi oma nõusoleku tagasi võtab.",
    waitlistEmpty: "Ootenimekirjaga ei ole veel keegi liitunud.",
    remove: "Eemalda",
    removeError: "Seda aadressi ei õnnestunud eemaldada.",
    retention: "Vastused, külastused ja e-posti aadressid, mis on vanemad kui {months} kuud, kustutatakse automaatselt.",
  },
  // {instagram} becomes a link to the brand's Instagram profile; [label](url) becomes a link.
  privacy: {
    title: "Privaatsuspoliitika",
    metaDescription:
      "Kuidas Sweet Tallinn kogub, kasutab ja säilitab turu-uuringu lehelt saadud teavet ning kuidas kasutada oma isikuandmete kaitse üldmäärusest (GDPR) tulenevaid õigusi.",
    eyebrow: "Teie andmed",
    updated: "Viimati uuendatud: 9. detsember 2026",
    sections: [
      {
        title: "Kes me oleme",
        paragraphs: [
          "Sweet Tallinn on isiklik loominguline portfoolio ja turu-uuringu projekt, mis asub Tallinnas. See ei ole tegutsev toidukäitlemisettevõte ning selle veebilehe kaudu ei müüda midagi.",
          "Kõigi oma andmeid puudutavate küsimustega võtke meiega ühendust meie Instagrami profiili {instagram} kaudu.",
        ],
      },
      {
        title: "Mida me kogume",
        paragraphs: [
          "Huvi toodete vastu ja küsitluse vastused. Lehel „Aidake meil kujundada Sweet Tallinna“ salvestame, millise loomingu te valite, ning kui otsustate vastata, siis ka selle, kui sageli kaaluksite Pärsia maiustuste ostmist, milline hinnavahemik tundub mõistlik ja kus te asute: Tallinnas, Tartus, mujal Eestis, mõnes teises Euroopa linnas või mujal maailmas. Need vastused salvestatakse ilma teie nime, e-posti aadressi, IP-aadressi või muu tunnuseta ning neid ei seota teie e-posti aadressiga.",
          "E-posti aadress (vabatahtlik). Ainult juhul, kui te selle sisestate ja märgite nõusoleku ruudu, salvestame teie e-posti aadressi, nõusoleku sõnastuse, millega nõustusite, ning kuupäeva ja kellaaja.",
          "Lehe külastused. Loeme uuringulehe külastusi, salvestades üksnes iga külastuse aja, et näha, kui suur osa külastajatest tagasisidet annab.",
          "Teie brauseris. Uuringuleht hoiab teie brauseris väikest märget, et meeles pidada, et olete tagasisidet juba jaganud, ja et sama külastust ei loetaks kaks korda. Märge ei sisalda isikuandmeid ning see kaob, kui kustutate brauseris veebilehe andmed.",
        ],
      },
      {
        title: "Miks me seda kogume",
        paragraphs: [
          "Kasutame vastuseid ja külastuste arvu üksnes selleks, et mõista, kas Tallinnas on huvi Pärsiast inspireeritud kondiitritoodete vastu, enne kui otsustame, kas alustada registreeritud toidukäitlemisettevõttega. Tugineme oma õigustatud huvile seda nõudlust uurida.",
          "Kasutame teie e-posti aadressi üksnes selleks, et saata aeg-ajalt teateid Sweet Tallinna võimaliku tulevase avamise kohta, ja ainult teie nõusoleku alusel. Me ei müü kunagi andmeid ega kasuta neid reklaamiks.",
        ],
      },
      {
        title: "Kui kaua me andmeid säilitame",
        paragraphs: [
          "Küsitluse vastuseid, külastuste arvu ja ootenimekirja e-posti aadresse säilitatakse kuni {months} kuud ning seejärel kustutatakse need automaatselt. Teie e-posti aadress kustutatakse varem, kui võtate oma nõusoleku tagasi.",
        ],
      },
      {
        title: "Kes andmeid saab",
        paragraphs: [
          "Andmeid hoitakse Lovable'is – teenusepakkuja juures, kes majutab seda veebilehte ja selle andmebaasi ning töötleb andmeid meie nimel. Me ei jaga neid kellegi teisega.",
          "See veebileht laadib oma kirjatüübid Google Fontsist, seega ühendub teie brauser lehe avamisel Google'iga. Instagrami lingid viivad teid Instagrami, millel on oma privaatsuspoliitika.",
        ],
      },
      {
        title: "Analüütika ja küpsised",
        paragraphs: [
          "See veebileht kasutab Lovable'i külastusanalüütikat. See ei kasuta küpsiseid, ei salvesta midagi teie seadmesse, ei säilita IP-aadresse ega tuvasta külastajaid. Lovable kogub neid andmeid meie jaoks. [Lovable'i privaatsuspoliitika](https://lovable.dev/privacy) selgitab, kuidas ta neid käsitleb.",
          "Analüütika registreerib külastatud lehed, kust külastajad tulid, nende riigi, brauseri, operatsioonisüsteemi ja seadme tüübi, kui kaua nad lehel viibivad, kui kiiresti lehed laadivad, vead ning millistele nuppudele ja linkidele klõpsatakse. Üksikasjalikke andmeid säilitatakse 90 päeva ja päevakokkuvõtteid ühe aasta.",
          "Registreerime klõpse ja muid tegevusi iga külastaja puhul, välja arvatud juhul, kui teie brauser saadab Global Privacy Controli signaali. Põhilist külastusstatistikat loeme iga külastaja kohta: külastatud lehed, lehel veedetud aeg, lehe kiirus ja vead. See ei kasuta küpsiseid ega tuvasta teid.",
          "Meie majutusteenuse pakkuja seab ühe hädavajaliku küpsise. See tagab, et iga laaditav leht pärineb veebilehe samast versioonist. See ei sisalda teavet teie kohta ja aegub 7 päeva jooksul.",
          "Keelevalik. Kui vahetate keelt, salvestab veebileht teie valiku küpsisesse ja teie brauseri mällu kuni üheks aastaks, et iga leht avaneks teie valitud keeles. See sisaldab üksnes keelekoodi ega mingit teavet teie kohta.",
          "Külastajatel ei paluta kunagi sisse logida. Privaatne haldusala seab sisselogimisküpsised ainult veebilehe haldajale.",
        ],
      },
      {
        title: "Teie õigused GDPR-i alusel",
        paragraphs: [
          "Teil on õigus taotleda juurdepääsu oma isikuandmetele, nende parandamist või kustutamist, piirata nende kasutamist või esitada sellele vastuväiteid ning saada andmed ülekantaval kujul. E-kirjade saamise nõusoleku võite igal ajal tagasi võtta; see ei mõjuta midagi, mis tehti enne nõusoleku tagasivõtmist.",
          "Nende õiguste kasutamiseks võtke meiega ühendust {instagram} kaudu. Vastame ühe kuu jooksul. Kuna küsitluse vastused salvestatakse ilma ühegi tunnuseta, ei saa me kindlaks teha, millised vastused on teie omad; teie e-posti aadress on ainus isikuandmete liik, mida saame leida ja kustutada.",
          "Teil on ka õigus esitada kaebus Andmekaitse Inspektsioonile, [www.aki.ee](https://www.aki.ee).",
        ],
      },
    ],
  },
};
