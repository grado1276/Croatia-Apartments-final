import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Wifi, Car, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import apartment1 from '@/assets/apartment-1.jpg';
import apartment2 from '@/assets/apartment-2.jpg';
import apartment3 from '@/assets/apartment-3.jpg';

const Home = () => {
  const apartments = [
    {
      id: 1,
      name: 'Luksuzni apartman uz more',
      location: 'Split, Hrvatska',
      price: '€120/noć',
      rating: 4.9,
      reviews: 127,
      image: apartment1,
      features: ['2-4 osobe', 'Wi-Fi', 'Parking', 'Pogled na more'],
      description: 'Moderan apartman s panoramskim pogledom na Jadransko more i luksuznim sadržajima.'
    },
    {
      id: 2,
      name: 'Romantičan apartman s terasom',
      location: 'Dubrovnik, Hrvatska',
      price: '€95/noć',
      rating: 4.8,
      reviews: 89,
      image: apartment2,
      features: ['2 osobe', 'Wi-Fi', 'Terasa', 'Klimatizacija'],
      description: 'Udoban apartman s privatnom terasom i prekrasnim pogledom na obalu.'
    },
    {
      id: 3,
      name: 'Tradicionalni kameni apartman',
      location: 'Hvar, Hrvatska',
      price: '€85/noć',
      rating: 4.7,
      reviews: 156,
      image: apartment3,
      features: ['2-6 osoba', 'Wi-Fi', 'Dvorište', 'Kuhinja'],
      description: 'Šarmantni apartman u tradicionalnoj kamenoj arhitekturi s privatnim dvorištem.'
    }
  ];

  const getFeatureIcon = (feature: string) => {
    if (feature.includes('osob')) return <Users className="w-4 h-4" />;
    if (feature.includes('Wi-Fi')) return <Wifi className="w-4 h-4" />;
    if (feature.includes('Parking')) return <Car className="w-4 h-4" />;
    return <Coffee className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative gradient-hero text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Pronađite savršen apartman u Hrvatskoj
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Luksuzni apartmani uz more s nezaboravnim pogledima
          </p>
          <Button size="lg" className="btn-sunset text-lg px-8 py-4">
            Istražite apartmane
          </Button>
        </div>
      </section>

      {/* Apartments Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Naši apartmani
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Odaberite između naših prekrasno uređenih apartmana, svaki s jedinstvenim karakterom
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {apartments.map((apartment) => (
              <Card key={apartment.id} className="card-apartment">
                <div className="relative">
                  <img
                    src={apartment.image}
                    alt={apartment.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{apartment.rating}</span>
                      <span className="text-sm text-muted-foreground">({apartment.reviews})</span>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{apartment.name}</h3>
                      <div className="flex items-center text-muted-foreground mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{apartment.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{apartment.price}</div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 text-sm">
                    {apartment.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {apartment.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-1 bg-accent/50 px-2 py-1 rounded-full text-xs"
                      >
                        {getFeatureIcon(feature)}
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to={`/apartman/${apartment.id}`}>
                    <Button className="w-full btn-ocean">
                      Rezerviraj sada
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Zašto odabrati nas?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-16 h-16 gradient-ocean rounded-full flex items-center justify-center mx-auto">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Idealne lokacije</h3>
              <p className="text-muted-foreground">
                Svi apartmani su smješteni na najljepšim lokacijama uz hrvatsku obalu
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 gradient-ocean rounded-full flex items-center justify-center mx-auto">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Vrhunska kvaliteta</h3>
              <p className="text-muted-foreground">
                Luksuzno opremljeni apartmani s najmodernijim sadržajima
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="w-16 h-16 gradient-ocean rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Izvrsna usluga</h3>
              <p className="text-muted-foreground">
                Naš tim je dostupan 24/7 za sva vaša pitanja i potrebe
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;