import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Users, Wifi, Car, Coffee, Calendar, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import apartment1 from '@/assets/apartment-1.jpg';
import apartment2 from '@/assets/apartment-2.jpg';
import apartment3 from '@/assets/apartment-3.jpg';

const ApartmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const apartments = {
    '1': {
      name: 'Luksuzni apartman uz more',
      location: 'Split, Hrvatska',
      price: 120,
      rating: 4.9,
      reviews: 127,
      image: apartment1,
      features: ['2-4 osobe', 'Wi-Fi', 'Parking', 'Pogled na more', 'Klimatizacija', 'Kuhinja'],
      description: 'Ovaj moderni apartman nudi nezaboravan boravak uz Jadransko more. Prostrani dnevni boravak s panoramskim prozorima, potpuno opremljena kuhinja i udobne spavaće sobe čine ovaj apartman savršenim za vaš odmor.',
      amenities: ['Potpuno opremljena kuhinja', 'Klima uređaj', 'Wi-Fi internet', 'TV s kabelskim programima', 'Fen za kosu', 'Sef', 'Parking mjesto']
    },
    '2': {
      name: 'Romantičan apartman s terasom',
      location: 'Dubrovnik, Hrvatska',
      price: 95,
      rating: 4.8,
      reviews: 89,
      image: apartment2,
      features: ['2 osobe', 'Wi-Fi', 'Terasa', 'Klimatizacija', 'Pogled na more'],
      description: 'Šarmantni apartman savršen za romantičan bijeg. Privatna terasa s pogledom na obalu, udobna spavaća soba i moderni sadržaji čine ovaj apartman idealnim za parove.',
      amenities: ['Privatna terasa', 'Klima uređaj', 'Wi-Fi internet', 'Mini kuhinja', 'Fen za kosu', 'Posteljina i ručnici']
    },
    '3': {
      name: 'Tradicionalni kameni apartman',
      location: 'Hvar, Hrvatska',
      price: 85,
      rating: 4.7,
      reviews: 156,
      image: apartment3,
      features: ['2-6 osoba', 'Wi-Fi', 'Dvorište', 'Kuhinja', 'Klima'],
      description: 'Autentičan kameni apartman koji spaja tradicionalnu hrvatsku arhitekturu s modernim udobnostima. Prostrano dvorište i potpuno opremljena kuhinja idealna za obitelji.',
      amenities: ['Privatno dvorište', 'Potpuno opremljena kuhinja', 'Klima uređaj', 'Wi-Fi internet', 'Perilica rublja', 'Parking', 'Roštilj']
    }
  };

  const apartment = apartments[id as keyof typeof apartments];

  if (!apartment) {
    return <div>Apartman nije pronađen</div>;
  }

  const getFeatureIcon = (feature: string) => {
    if (feature.includes('osob')) return <Users className="w-4 h-4" />;
    if (feature.includes('Wi-Fi')) return <Wifi className="w-4 h-4" />;
    if (feature.includes('Parking')) return <Car className="w-4 h-4" />;
    return <Coffee className="w-4 h-4" />;
  };

  const calculateTotal = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const checkIn = new Date(formData.checkIn);
    const checkOut = new Date(formData.checkOut);
    const days = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 3600 * 24));
    return days > 0 ? days * apartment.price : 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking process
    navigate('/potvrda', { 
      state: { 
        apartment: apartment.name,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: formData.guests,
        total: calculateTotal()
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Nazad</span>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Apartment Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative">
              <img
                src={apartment.image}
                alt={apartment.name}
                className="w-full h-96 object-cover rounded-xl"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">{apartment.rating}</span>
                  <span className="text-sm text-muted-foreground">({apartment.reviews})</span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{apartment.name}</h1>
                  <div className="flex items-center text-muted-foreground mb-4">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span className="text-lg">{apartment.location}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">€{apartment.price}</div>
                  <div className="text-muted-foreground">po noći</div>
                </div>
              </div>

              <p className="text-muted-foreground text-lg mb-6">
                {apartment.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3">Sadržaji</h3>
                <div className="flex flex-wrap gap-3">
                  {apartment.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 bg-accent/50 px-3 py-2 rounded-full"
                    >
                      {getFeatureIcon(feature)}
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-xl font-semibold mb-3">Što je uključeno</h3>
                <ul className="grid md:grid-cols-2 gap-2">
                  {apartment.amenities.map((amenity, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Rezervirajte sada</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="checkIn">Dolazak</Label>
                      <Input
                        id="checkIn"
                        name="checkIn"
                        type="date"
                        value={formData.checkIn}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="checkOut">Odlazak</Label>
                      <Input
                        id="checkOut"
                        name="checkOut"
                        type="date"
                        value={formData.checkOut}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="guests">Broj gostiju</Label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                      required
                    >
                      <option value="1">1 osoba</option>
                      <option value="2">2 osobe</option>
                      <option value="3">3 osobe</option>
                      <option value="4">4 osobe</option>
                      <option value="5">5 osoba</option>
                      <option value="6">6 osoba</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="name">Ime i prezime</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Poruka (opcionalno)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Posebni zahtjevi ili pitanja..."
                    />
                  </div>

                  {calculateTotal() > 0 && (
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Ukupno:</span>
                        <span className="text-2xl font-bold text-primary">€{calculateTotal()}</span>
                      </div>
                      <div className="text-sm text-muted-foreground mt-1">
                        {Math.ceil((new Date(formData.checkOut).getTime() - new Date(formData.checkIn).getTime()) / (1000 * 3600 * 24))} noći × €{apartment.price}
                      </div>
                    </div>
                  )}

                  <Button type="submit" className="w-full btn-ocean flex items-center space-x-2">
                    <CreditCard className="w-4 h-4" />
                    <span>Rezerviraj apartman</span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApartmentDetail;