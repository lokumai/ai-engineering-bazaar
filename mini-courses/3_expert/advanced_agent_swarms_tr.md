# İleri Seviye Agent Swarm'ları

*(Bu bir placeholder modül: şimdilik kısa bir özet, tam ders içeriği yakında geliyor.)*

Tek bir büyük hedef üzerinde paralel çalışan çok sayıda agent. İleri Seviye Multi-Agent, rolleri belli
birkaç agent'ı ele alır; bu modül ise worker sayısı arttığında ve hiçbir yönetici hepsini tek başına takip edemediğinde nelerin değiştiğini anlatır.

**Bu modülde işlenecek konular**:
- Burada swarm ne demek: paralel çalışan çok sayıda worker; Multi-Agent Sistemler modülünde yine swarm diye anılan Network tasarımı değil
- Üç tasarım yan yana: message board, metaharness ve dynamic workflow'lar
- Message board ile agent team'lerin farkı: her worker'ın okuyabildiği paylaşımlar ya da ortak bir görev listesinin yanında tek bir ekip arkadaşına giden mesajlar
- Yalnızca işlem gücünü değil, context'i de ölçeklemenin bir yolu olarak swarm
- Worker'lar bulduklarını nasıl paylaşır: mesajlar, ortak hafıza, ortak ve ayrı çalışma alanları
- Swarm harness: worker'ları çalıştıran ve düzenli tutan katman
- Tek bir agent'ın daha iyi olduğu durumlar: token maliyeti, tekrarlanan işler ve birbiriyle çakışan sürümler

**Başlangıç için kaynaklar**:
- [Studying Swarm Architectures](https://www.letta.com/blog/studying-swarm-architectures/): Letta, message board, metaharness ve dynamic workflow tasarımlarını uzun mühendislik görevlerinde karşılaştırıyor
- [Swarm Harnesses](https://www.letta.com/blog/swarm-harness/): bir swarm'ı çalıştıran harness üzerine, yine Letta'dan
- [Decentralized Agent Swarms: How Do Agents Communicate and Coordinate?](https://arxiv.org/abs/2612.31265): bir swarm'ın tek agent'ı ne zaman geçtiğini inceleyen bağımsız bir çalışma; işin nasıl düzenlendiği, çoğu zaman agent'ların ne kadar konuştuğundan daha önemli çıkıyor
