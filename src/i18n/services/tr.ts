import type { ServiceDictionary } from './types';

const tr: ServiceDictionary = {
  ui: {
    breadcrumbHome: 'Ana sayfa',
    faq: 'Sık sorulan sorular',
    others: 'Diğer hizmetlerimiz',
    more: 'Daha fazla bilgi →',
    servicesTitle: 'Hizmetlerimiz',
    ctaTitle: 'Dostunuz hakkında konuşalım.',
    ctaText: 'Ön rezervasyon formunu doldurun: form WhatsApp’ta açılır ve Marianna size geri dönüş yapar.',
  },
  pages: {
    pension: {
      slug: 'kopek-pansiyonu-toulouse',
      title: 'Aile ortamında köpek pansiyonu, Toulouse | PawZenTopia',
      description:
        'Saint-Jean’da (31240), Toulouse yakınında aile ortamında köpek pansiyonu: köpek oteline sıcak bir alternatif, boyuta göre gecesi {boardingMin}–{boardingMax} €.',
      h1: 'Saint-Jean’da aile ortamında köpek pansiyonu',
      name: 'Aile ortamında köpek pansiyonu',
      serviceType: 'Köpek pansiyonu',
      photo: 'familyCare',
      intro: [
        'Birkaç günlüğüne uzaklaşıyorsunuz ve güvenebileceğiniz bir köpek bakımı mı arıyorsunuz? PawZenTopia, Saint-Jean’da (31240), tüm Toulouse metropol bölgesindeki köpekler için aile ortamında pansiyon sunuyor.',
        'Bir köpek otelinden farklı olarak, dostunuzun alışkanlıklarını koruduğu, evde sıcak bir konaklama.',
      ],
      sections: [
        {
          h2: 'Küçük ölçekli, ev gibi bir pansiyon',
          p: [
            'Her köpek bir birey olarak karşılanır. Marianna, konaklamanın sorunsuz geçmesi için köpeğin karakterini, ritmini ve onu neyin rahatlattığını anlamaya zaman ayırır.',
            'Pansiyon gecelik olarak ve müsaitliğe göre yapılır. Gece kalmadan gündüz bakımı için [[creche|köpek kreşimize]] de göz atın.',
          ],
        },
        { h2: 'Köpek pansiyonu fiyatları', price: 'boarding' },
        { h2: 'Temizlik ve tüy bakımı', price: 'grooming' },
        {
          h2: 'Nasıl rezervasyon yapılır?',
          p: [
            'Ön rezervasyon formunu doldurun (tarihler, köpeğinizin boyutu ve alışkanlıkları): form göndermeniz için WhatsApp’ta açılır. Rezervasyonu en az 10 gün önceden yapın; ilk konaklamadan önce 24 saatlik deneme günü zorunludur. Fransızca, İngilizce ve Türkçe konuşuyoruz.',
          ],
        },
        {
          h2: 'Hizmet bölgesi',
          p: ['PawZenTopia, Saint-Jean’da (31240) bulunur ve Toulouse ile Toulouse metropol bölgesindeki köpekleri kabul eder.'],
        },
      ],
      faq: [
        {
          q: 'Pansiyonda bir gece ne kadar?',
          a: 'Köpeğinizin boyutuna göre gün ya da gece başına {boardingMin}–{boardingMax} € (yukarıdaki tabloya bakın).',
        },
        { q: 'Uzun konaklamalar için bir fırsat var mı?', a: '{boardingOffer}' },
        { q: 'Kedileri pansiyona alıyor musunuz?', a: 'Hayır. Kediler pansiyona kabul edilmez; yalnızca evde [[petSitting|kedi bakımı]] yapıyoruz.' },
        { q: 'Pansiyona eğitim dahil mi?', a: 'Hayır, pansiyon eğitimsiz bir bakımdır. Davranış çalışması için [[education|köpek eğitimi]] sayfasına bakın.' },
        { q: 'Deneme günü gerekli mi?', a: 'Evet. İlk konaklamadan önce 24 saatlik ücretli deneme günü zorunludur: köpeğinizin boyutundaki fiyatın 10 € eksiği ({trialPrice}).' },
        { q: 'Ne kadar önceden rezervasyon yapmalıyım?', a: 'En az 10 gün önceden. Son dakika pansiyon yoktur.' },
        { q: 'Nasıl rezervasyon yapabilirim?', a: 'Ön rezervasyon formunu doldurarak; form göndermeniz için WhatsApp’ta açılır.' },
      ],
    },
    creche: {
      slug: 'kopek-kresi-toulouse',
      title: 'Saint-Jean’da köpek kreşi, Toulouse | PawZenTopia',
      description:
        'Saint-Jean’da (31240), Toulouse yakınında köpek kreşi: köpeğiniz için eğitimsiz gündüz bakımı, boyuta göre günlüğü {boardingMin}–{boardingMax} €.',
      h1: 'Saint-Jean’da köpek kreşi, Toulouse yakınında',
      name: 'Köpek kreşi',
      serviceType: 'Köpek kreşi (gündüz bakımı)',
      photo: 'approach',
      intro: [
        'Köpeğiniz bütün gün yalnız kalmayı sevmiyor mu? PawZenTopia’nın Saint-Jean’daki (31240) köpek kreşinde dostunuz günü kendi ritminde, yalnız kalmadan geçirir; akşam onu alırsınız.',
      ],
      sections: [
        {
          h2: 'Eğitim içermeyen gündüz bakımı',
          p: [
            'Kreş basit bir gündüz bakımıdır: refakat, ilgi ve oyun dolu anlar; eğitim programı yoktur. Her köpek, karakterine ve ritmine saygı gösterilerek bir birey olarak karşılanır.',
            'Köpeğinizin davranışları üzerinde çalışmak gerekiyorsa [[education|köpek eğitimi]], bir ilk davranış değerlendirmesiyle ayrıca sunulur.',
          ],
        },
        { h2: 'Köpek kreşi fiyatları', price: 'boarding' },
        { h2: 'Temizlik ve tüy bakımı', price: 'grooming' },
        {
          h2: 'Kimler için?',
          p: ['Saint-Jean, Toulouse ve Toulouse metropol bölgesinde çalışan ya da gün boyu evde olmayan köpek sahipleri ve yalnız kalmak yerine refakati tercih eden köpekler için.'],
        },
        {
          h2: 'Nasıl işliyor?',
          p: ['Ön rezervasyon formunu doldurun (istediğiniz günler, köpeğinizin boyutu ve alışkanlıkları): form göndermeniz için WhatsApp’ta açılır. Rezervasyonu en az 10 gün önceden yapın; ilk günden önce 24 saatlik deneme günü zorunludur.'],
        },
      ],
      faq: [
        { q: 'Kreşte bir gün ne kadar?', a: 'Köpeğinizin boyutuna göre günlüğü {boardingMin}–{boardingMax} €.' },
        { q: 'Köpeğim gece de kalabilir mi?', a: 'Evet, müsaitliğe göre ve gece başına aynı fiyatla [[pension|aile ortamında pansiyonda]] (gecelik).' },
        { q: 'Paket var mı?', a: 'Evet: 12 günlük kreş paketi toplamdan %{crechePackPercent} indirim sağlar.' },
        { q: 'Deneme günü gerekli mi?', a: 'Evet, ilk gelişten önce 24 saatlik ücretli deneme günü zorunludur ({trialPrice}).' },
        { q: 'Kreşe eğitim dahil mi?', a: 'Hayır. Kreş eğitim içermeyen bir gündüz bakımıdır; [[education|eğitimli kreş]] teklif üzerine mümkündür.' },
        { q: 'Kedi kabul ediyor musunuz?', a: 'Hayır, kediler yalnızca evde [[petSitting|kedi bakımı]] ile bakılır.' },
      ],
    },
    petSitting: {
      slug: 'evcil-hayvan-bakimi-toulouse',
      title: 'Evde evcil hayvan ve kedi bakımı, Toulouse | PawZenTopia',
      description:
        'Saint-Jean ve Toulouse’da evde evcil hayvan bakımı: köpek gezdirme ve kedi bakımı, 40–60 dakikalık ziyaretler, ziyaret başı {visitPrice}.',
      h1: 'Saint-Jean ve Toulouse’da evde evcil hayvan bakımı',
      name: 'Evde evcil hayvan bakımı',
      serviceType: 'Evde evcil hayvan bakımı (köpek bakımı, köpek gezdirme, kedi bakımı)',
      photo: 'visits',
      intro: [
        'Hayvanınız evinde daha mı huzurlu? Evde bakımda PawZenTopia ona gelir. Marianna, Saint-Jean’da (31240) ve Toulouse metropol bölgesinde evde evcil hayvan bakımı sunuyor: köpekler ve kediler için 40–60 dakikalık bireysel ziyaretler.',
      ],
      sections: [
        {
          h2: 'Köpek bakımı ve gezdirme',
          p: ['Ziyaret sırasında köpeğiniz 40–60 dakikalık bir yürüyüşün (köpek gezdirme), bakımın ve özenli bir refakatin tadını çıkarır.'],
        },
        {
          h2: 'Kedi bakımı: evinizde',
          p: ['Kediler pansiyona kabul edilmez: kedi bakımı yalnızca evinizde yapılır. Her ziyarette kum kabı, mama, sevgi ya da oyun ve 40–60 dakikalık refakat vardır.'],
        },
        { h2: 'Evde bakım fiyatları', price: 'visits' },
        {
          h2: 'Son dakika için bir çözüm',
          p: [
            'Pansiyon son dakika talebi kabul etmez. Başka bir çözümünüz yoksa köpeğinizle kendi evinizde ilgilenebilirim: mama, yürüyüş ve ihtiyaçları. Köpeğiniz geceleri evde yalnız kalabilmelidir.',
          ],
        },
        {
          h2: 'Nasıl rezervasyon yapılır?',
          p: ['Ön rezervasyon formunu doldurun: tarihleriniz, hayvanınız ve yaşadığınız yerle birlikte göndermeniz için WhatsApp’ta açılır. Düzenli ziyaretler için abonelik ve paketler talep üzerine sunulur.'],
        },
      ],
      faq: [
        { q: 'Kedilere bakıyor musunuz?', a: 'Evet, yalnızca evde (kedi bakımı): kediler pansiyona kabul edilmez.' },
        { q: 'Bir ziyaret ne kadar sürer?', a: 'Birebir olarak 40 ila 60 dakika.' },
        { q: 'Bir ziyaret ne kadar?', a: 'Köpek ya da kedi için ziyaret başı {visitPrice}. {visitSurcharge}' },
        { q: 'Düzenli ziyaretler için paket var mı?', a: 'Evet, abonelikler ve düzenli paketler talep üzerine, teklifle sunulur.' },
        { q: 'Hangi bölgede hizmet veriyorsunuz?', a: 'Saint-Jean’da (31240) ve Toulouse metropol bölgesinde.' },
      ],
    },
    education: {
      slug: 'kopek-egitimi-toulouse',
      title: 'Toulouse’da köpek eğitimi ve davranış | PawZenTopia',
      description: 'Saint-Jean’da (31240), Toulouse yakınında köpek eğitimi: ücretsiz tanışma, davranış değerlendirmesi, {sessionPrice}’dan itibaren bireysel seanslar ve paketler.',
      h1: 'Saint-Jean’da köpek eğitimi, Toulouse yakınında',
      name: 'Köpek eğitimi',
      serviceType: 'Köpek eğitimi ve davranış',
      photo: 'training',
      intro: [
        'Köpeğinizin öğrenmeye, başkalarıyla daha iyi geçinmeye ya da dengesini yeniden bulmaya mı ihtiyacı var? PawZenTopia, Saint-Jean’da (31240), Toulouse ve metropol bölgesindeki köpekler için köpek eğitimi sunuyor.',
      ],
      sections: [
        {
          h2: 'Dinlemeye dayanan sabırlı bir yaklaşım',
          p: [
            'Her köpek bir birey olarak karşılanır. Rehberlik sabırlıdır, dinlemeye ve güvene dayanır: köpeğin karakterini, ritmini ve onu neyin rahatlattığını anlamak için zaman ayırırız.',
          ],
        },
        {
          h2: 'Başlangıç için ücretsiz bir tanışma',
          p: [
            'Herhangi bir taahhütten önce, en fazla 25 dakikalık ücretsiz ve bağlayıcı olmayan bir ön tanışmayla birbirimizi tanır ve köpeğinizi konuşuruz.',
          ],
        },
        {
          h2: 'Davranış değerlendirmesi',
          p: [
            'Davranış değerlendirmesi 1,5 saat sürer. Köpeğinizi anlamamıza ve uygun desteği seçmemize yardımcı olur. Sorun evdeki günlük yaşamla ilgiliyse değerlendirme evinizde yapılabilir.',
          ],
        },
        {
          h2: 'Öncelikle dışarıda bireysel seanslar',
          p: [
            'Bireysel eğitim seansları öncelikle dışarıda, güvenli yerlerde yapılır. Değerlendirmeden sonra bir eğitime başlamak için en az 3 seans gerekir: 3, 5 ve 8 seanslık paketler sunulur.',
          ],
        },
        { h2: 'Köpek eğitimi fiyatları', price: 'training' },
      ],
      faq: [
        { q: 'İlk tanışma ücretli mi?', a: 'Hayır. Ön tanışma ücretsiz ve bağlayıcı değildir; en fazla 25 dakika sürer.' },
        { q: 'Davranış değerlendirmesi ne kadar?', a: 'Davranış değerlendirmesinin ücreti {assessmentPrice}, süresi 1,5 saattir.' },
        { q: 'Kaç seans gerekir?', a: 'Değerlendirmeden sonra bir eğitime başlamak için en az 3 seans. Paketler: 3 seans ({pack3Price}), 5 seans ({pack5Price}) ya da 8 seans ({pack8Price}).' },
        { q: 'Seanslar nerede yapılıyor?', a: 'Öncelikle dışarıda, güvenli yerlerde. Sorun evdeki günlük yaşamla ilgiliyse değerlendirme evinizde yapılabilir.' },
        { q: 'Seanslar bittikten sonra ne olur?', a: 'İstediğiniz zaman mesajla ücretsiz soru sorabilirsiniz. Köpeğinizin yeni bir değerlendirmeye ya da yeniden seanslara ihtiyacı olursa bunu birlikte yaparız.' },
        { q: 'Eğitimli kreş sunuyor musunuz?', a: 'Evet, duruma göre teklif üzerine. Klasik [[creche|köpek kreşi]] ise eğitim içermeyen bir gündüz bakımıdır.' },
        { q: 'Nasıl başlarım?', a: 'Ön rezervasyon formunu doldurup “Eğitim”i seçin: form göndermeniz için WhatsApp’ta açılır.' },
      ],
    },
  },
};

export default tr;
