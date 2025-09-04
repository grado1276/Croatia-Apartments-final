import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Calendar, Users, MapPin, Mail, Phone, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Confirmation = () => {
  const location = useLocation();
  const bookingData = location.state;

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Podaci o rezervaciji nisu pronađeni</h2>
            <p className="text-muted-foreground mb-6">
              Molimo pokušajte ponovno rezervirati apartman.
            </p>
            <Link to="/">
              <Button className="btn-ocean">
                Povratak na početnu
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const bookingNumber = `CA${Date.now().toString().slice(-6)}`;
  const bookingDate = new Date().toLocaleDateString('hr-HR');

  return (
    <div className="min-h-screen bg-background">
      {/* Success Header */}
      <section className="gradient-ocean text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Rezervacija potvrđena!</h1>
          <p className="text-xl md:text-2xl text-white/90">
            Hvala vam na rezervaciji. Uskoro ćemo vam poslati detalje na email.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Booking Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Detalji rezervacije</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-primary/10 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Broj rezervacije:</span>
                      <p className="font-bold text-primary text-lg">{bookingNumber}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Datum rezervacije:</span>
                      <p className="font-semibold">{bookingDate}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">{bookingData.apartment}</p>
                      <p className="text-sm text-muted-foreground">Apartman</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">
                        {new Date(bookingData.checkIn).toLocaleDateString('hr-HR')} - {new Date(bookingData.checkOut).toLocaleDateString('hr-HR')}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {Math.ceil((new Date(bookingData.checkOut).getTime() - new Date(bookingData.checkIn).getTime()) / (1000 * 3600 * 24))} noći
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-semibold">{bookingData.guests} {bookingData.guests === '1' ? 'osoba' : 'osobe'}</p>
                      <p className="text-sm text-muted-foreground">Gostiju</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Ukupno:</span>
                    <span className="text-2xl font-bold text-primary">€{bookingData.total}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card>
              <CardHeader>
                <CardTitle>Sljedeći koraci</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold">Potvrda emailom</h4>
                      <p className="text-sm text-muted-foreground">
                        U sljedećih 15 minuta ćete primiti detaljnu potvrdu rezervacije na vašu email adresu.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold">Kontakt s domaćinom</h4>
                      <p className="text-sm text-muted-foreground">
                        24 sata prije dolaska, domaćin će vas kontaktirati s detaljima o dolasku i ključevima.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold mt-1">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold">Uživajte u boravku</h4>
                      <p className="text-sm text-muted-foreground">
                        Dobrodošli u vaš apartman! Kontakt podršku 24/7 dostupnu za sve vaše potrebe.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Kontakt podaci</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-primary" />
                      <span>+385 21 123 456</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-primary" />
                      <span>info@croatia-apartments.hr</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Link to="/">
                    <Button className="w-full btn-ocean mb-2">
                      <Home className="w-4 h-4 mr-2" />
                      Povratak na početnu
                    </Button>
                  </Link>
                  
                  <Link to="/kontakt">
                    <Button variant="outline" className="w-full">
                      Kontaktirajte nas
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Important Information */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Važne informacije</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Politika otkazivanja</h4>
                  <p className="text-muted-foreground">
                    Besplatno otkazivanje je moguće do 7 dana prije datuma dolaska. 
                    Za otkazivanje kasnije od toga naplaćuje se 50% iznosa rezervacije.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Check-in / Check-out</h4>
                  <p className="text-muted-foreground">
                    Check-in: 15:00 - 22:00<br />
                    Check-out: 08:00 - 11:00<br />
                    Za posebne dogovore kontaktirajte domaćina.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Što ponijeti</h4>
                  <p className="text-muted-foreground">
                    Ručnici i posteljina su uključeni. Preporučujemo da ponesite 
                    osobne potrepštine i kremu za sunčanje.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">COVID-19 sigurnost</h4>
                  <p className="text-muted-foreground">
                    Svi apartmani se temeljito čiste i dezinficiraju između gostiju 
                    prema najnovijim zdravstvenim protokolima.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Confirmation;