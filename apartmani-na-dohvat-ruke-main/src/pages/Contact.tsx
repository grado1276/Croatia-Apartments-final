import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefon',
      details: ['+385 21 123 456', '+385 98 765 432'],
      description: 'Dostupni smo 24/7 za hitne slučajeve'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@croatia-apartments.hr', 'rezervacije@croatia-apartments.hr'],
      description: 'Odgovorimo u roku od 2 sata'
    },
    {
      icon: MapPin,
      title: 'Adresa',
      details: ['Obala Hrvatskog narodnog preporoda 21', '21000 Split, Hrvatska'],
      description: 'Naš glavni ured u centru Splita'
    },
    {
      icon: Clock,
      title: 'Radno vrijeme',
      details: ['Pon-Pet: 08:00 - 20:00', 'Sub-Ned: 09:00 - 18:00'],
      description: 'Podrška gostima dostupna 24/7'
    }
  ];

  const locations = [
    { name: 'Split', address: 'Obala HNP 21, Split', phone: '+385 21 123 456' },
    { name: 'Dubrovnik', address: 'Stradun 15, Dubrovnik', phone: '+385 20 987 654' },
    { name: 'Hvar', address: 'Trg Sv. Stjepana 8, Hvar', phone: '+385 21 456 789' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Poruka poslana!",
      description: "Odgovorit ćemo vam u najkraćem mogućem roku.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-ocean text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Kontaktirajte nas</h1>
          <p className="text-xl md:text-2xl text-white/90">
            Tu smo za sva vaša pitanja i potrebe
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 gradient-ocean rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{info.title}</h3>
                  <div className="space-y-1 mb-3">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-primary font-medium">{detail}</p>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Send className="w-5 h-5" />
                    <span>Pošaljite nam poruku</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Ime i prezime *</Label>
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
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Telefon</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject">Predmet *</Label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Poruka *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={6}
                        placeholder="Opišite kako vam možemo pomoći..."
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full btn-ocean">
                      <Send className="w-4 h-4 mr-2" />
                      Pošaljite poruku
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Locations & Map */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Naše lokacije</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {locations.map((location, index) => (
                      <div key={index} className="border-b border-border last:border-b-0 pb-4 last:pb-0">
                        <h4 className="font-semibold text-lg text-primary mb-2">{location.name}</h4>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{location.address}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>{location.phone}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Često postavljena pitanja</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Kada je najbolje vrijeme za rezervaciju?</h4>
                      <p className="text-sm text-muted-foreground">
                        Preporučujemo rezervaciju barem 30 dana unaprijed, posebno tijekom ljetne sezone.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Je li moguće otkazati rezervaciju?</h4>
                      <p className="text-sm text-muted-foreground">
                        Da, besplatno otkazivanje je moguće do 7 dana prije dolaska.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Prihvaćaju li se kućni ljubimci?</h4>
                      <p className="text-sm text-muted-foreground">
                        U nekim apartmanima da, molimo provjerite pri rezervaciji.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;