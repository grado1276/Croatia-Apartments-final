import { Users, MapPin, Heart, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import croatiaHero from '@/assets/croatia-hero.jpg';

const About = () => {
  const teamMembers = [
    {
      name: 'Ana Marić',
      role: 'Osnivačica i CEO',
      description: 'S 15 godina iskustva u turizmu, Ana je pokretačka snaga našeg tima.'
    },
    {
      name: 'Marko Kovač',
      role: 'Direktor gostoprimstva',
      description: 'Marko osigurava da svaki gost ima nezaboravno iskustvo tijekom boravka.'
    },
    {
      name: 'Petra Novak',
      role: 'Voditelj apartmana',
      description: 'Petra se brine za kvalitetu i održavanje svih naših apartmana.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Zadovoljnih gostiju' },
    { number: '3', label: 'Luksuzna apartmana' },
    { number: '4.8', label: 'Prosječna ocjena' },
    { number: '5', label: 'Godina iskustva' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <img
          src={croatiaHero}
          alt="Hrvatska obala"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">O nama</h1>
            <p className="text-xl md:text-2xl">Vaši partneri za savršen odmor u Hrvatskoj</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Naša priča</h2>
            <p className="text-lg text-muted-foreground">
              Kako smo počeli i zašto volimo ono što radimo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Heart className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-semibold">Naša misija</h3>
                </div>
                <p className="text-muted-foreground">
                  Croatia Apartments nastao je iz ljubavi prema našoj prekrasnoj zemlji i želje da s gostima podijelimo najljepše što Hrvatska ima za ponuditi. Naša misija je pružiti nezaboravno iskustvo boravka u autentičnim apartmanima s pristupom najvišoj razini usluge.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-semibold">Naša lokacija</h3>
                </div>
                <p className="text-muted-foreground">
                  Smjestili smo naše apartmane na najljepšim lokacijama duž hrvatske obale - od historijskog Splita do romantičnog Dubrovnika i čarobnog Hvara. Svaka lokacija pažljivo je odabrana zbog svoje jedinstvenosti i pristupa najljepšim plažama.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Star className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-semibold">Naša vizija</h3>
                </div>
                <p className="text-muted-foreground">
                  Želimo biti prepoznati kao najbolji pružatelj apartmanskog smještaja u Hrvatskoj. Kontinuirano radimo na poboljšanju naših usluga i proširivanju ponude kako bismo svakom gostu pružili savršen odmor.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-6">
                  <CardContent className="space-y-2">
                    <div className="text-3xl font-bold text-primary">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Naš tim</h2>
            <p className="text-lg text-muted-foreground">
              Upoznajte ljude koji čine vaš boravak posebnim
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 gradient-ocean rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Naše vrijednosti</h2>
            <p className="text-lg text-muted-foreground">
              Principi koji nas vode u svakom aspektu našeg rada
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">Kvaliteta</h3>
              <p className="text-muted-foreground">
                Svaki apartman je pažljivo uređen i opremljen najboljih materijala. Redovito obavljamo inspekcije kako bismo osigurali najveće standarde kvalitete.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">Gostoprimstvo</h3>
              <p className="text-muted-foreground">
                Hrvatska tradicija gostoprimstva je u srcu svega što radimo. Naš tim je uvijek spreman pomoći i učiniti vaš boravak nezaboravnim.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">Autentičnost</h3>
              <p className="text-muted-foreground">
                Nudimo autentična iskustva koji kombinira moderna udobnosti s tradicijskim šarmom hrvatske arhitekture i kulture.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">Održivost</h3>
              <p className="text-muted-foreground">
                Posvećeni smo očuvanju prirodnih ljepota Hrvatske za buduće generacije kroz odgovorne turistične prakse.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;