import { useState } from 'react';
import { Calendar, Users, DollarSign, Settings, CheckCircle, Clock, XCircle, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

const Admin = () => {
  const { toast } = useToast();
  
  const [reservations, setReservations] = useState([
    {
      id: 1,
      guestName: 'Marko Petrović',
      apartment: 'Luksuzni apartman uz more',
      checkIn: '2024-07-15',
      checkOut: '2024-07-22',
      guests: 4,
      total: 840,
      status: 'pending',
      email: 'marko@example.com',
      phone: '+385 98 123 456'
    },
    {
      id: 2,
      guestName: 'Ana Kovač',
      apartment: 'Romantičan apartman s terasom',
      checkIn: '2024-08-01',
      checkOut: '2024-08-07',
      guests: 2,
      total: 570,
      status: 'confirmed',
      email: 'ana@example.com',
      phone: '+385 91 789 012'
    },
    {
      id: 3,
      guestName: 'Stefan Jovanović',
      apartment: 'Tradicionalni kameni apartman',
      checkIn: '2024-08-10',
      checkOut: '2024-08-17',
      guests: 6,
      total: 595,
      status: 'cancelled',
      email: 'stefan@example.com',
      phone: '+381 62 345 678'
    }
  ]);

  const [pricing, setPricing] = useState({
    apartment1: { name: 'Luksuzni apartman uz more', price: 120, available: true },
    apartment2: { name: 'Romantičan apartman s terasom', price: 95, available: true },
    apartment3: { name: 'Tradicionalni kameni apartman', price: 85, available: false }
  });

  const stats = {
    totalReservations: reservations.length,
    pendingReservations: reservations.filter(r => r.status === 'pending').length,
    confirmedReservations: reservations.filter(r => r.status === 'confirmed').length,
    totalRevenue: reservations.filter(r => r.status === 'confirmed').reduce((sum, r) => sum + r.total, 0)
  };

  const updateReservationStatus = (id: number, newStatus: string) => {
    setReservations(prev => 
      prev.map(reservation => 
        reservation.id === id ? { ...reservation, status: newStatus } : reservation
      )
    );
    toast({
      title: "Status ažuriran",
      description: `Rezervacija je ${newStatus === 'confirmed' ? 'potvrđena' : newStatus === 'cancelled' ? 'otkazana' : 'ažurirana'}.`,
    });
  };

  const updatePricing = (apartmentKey: string, newPrice: number) => {
    setPricing(prev => ({
      ...prev,
      [apartmentKey]: { ...prev[apartmentKey as keyof typeof prev], price: newPrice }
    }));
    toast({
      title: "Cijena ažurirana",
      description: "Nova cijena je uspješno spremljena.",
    });
  };

  const toggleAvailability = (apartmentKey: string) => {
    setPricing(prev => ({
      ...prev,
      [apartmentKey]: { 
        ...prev[apartmentKey as keyof typeof prev], 
        available: !prev[apartmentKey as keyof typeof prev].available 
      }
    }));
    toast({
      title: "Dostupnost ažurirana",
      description: "Status dostupnosti je promijenjen.",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Na čekanju</Badge>;
      case 'confirmed':
        return <Badge variant="secondary" className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Potvrđeno</Badge>;
      case 'cancelled':
        return <Badge variant="secondary" className="bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" />Otkazano</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Upravljanje apartmanima i rezervacijama</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ukupno rezervacija</p>
                  <p className="text-2xl font-bold">{stats.totalReservations}</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Na čekanju</p>
                  <p className="text-2xl font-bold">{stats.pendingReservations}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Potvrđeno</p>
                  <p className="text-2xl font-bold">{stats.confirmedReservations}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ukupna zarada</p>
                  <p className="text-2xl font-bold">€{stats.totalRevenue}</p>
                </div>
                <DollarSign className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="reservations" className="space-y-6">
          <TabsList>
            <TabsTrigger value="reservations" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Rezervacije</span>
            </TabsTrigger>
            <TabsTrigger value="pricing" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Cijene i dostupnost</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reservations">
            <Card>
              <CardHeader>
                <CardTitle>Upravljanje rezervacijama</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reservations.map((reservation) => (
                    <div key={reservation.id} className="border border-border rounded-lg p-4">
                      <div className="grid md:grid-cols-4 gap-4 items-center">
                        <div>
                          <h4 className="font-semibold">{reservation.guestName}</h4>
                          <p className="text-sm text-muted-foreground">{reservation.email}</p>
                          <p className="text-sm text-muted-foreground">{reservation.phone}</p>
                        </div>
                        
                        <div>
                          <p className="font-medium">{reservation.apartment}</p>
                          <p className="text-sm text-muted-foreground">
                            {reservation.checkIn} - {reservation.checkOut}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {reservation.guests} {reservation.guests === 1 ? 'osoba' : 'osobe'}
                          </p>
                        </div>
                        
                        <div className="text-center">
                          <p className="text-lg font-bold text-primary">€{reservation.total}</p>
                          {getStatusBadge(reservation.status)}
                        </div>
                        
                        <div className="flex space-x-2">
                          {reservation.status === 'pending' && (
                            <>
                              <Button
                                size="sm"
                                className="btn-ocean"
                                onClick={() => updateReservationStatus(reservation.id, 'confirmed')}
                              >
                                Potvrdi
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => updateReservationStatus(reservation.id, 'cancelled')}
                              >
                                Otkaži
                              </Button>
                            </>
                          )}
                          {reservation.status === 'confirmed' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateReservationStatus(reservation.id, 'cancelled')}
                            >
                              Otkaži
                            </Button>
                          )}
                          {reservation.status === 'cancelled' && (
                            <Button
                              size="sm"
                              className="btn-ocean"
                              onClick={() => updateReservationStatus(reservation.id, 'confirmed')}
                            >
                              Reaktiviraj
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing">
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(pricing).map(([key, apartment]) => (
                <Card key={key}>
                  <CardHeader>
                    <CardTitle className="text-lg">{apartment.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor={`price-${key}`}>Cijena po noći (€)</Label>
                      <div className="flex space-x-2">
                        <Input
                          id={`price-${key}`}
                          type="number"
                          value={apartment.price}
                          onChange={(e) => setPricing(prev => ({
                            ...prev,
                            [key]: { ...prev[key as keyof typeof prev], price: parseInt(e.target.value) || 0 }
                          }))}
                        />
                        <Button
                          size="sm"
                          className="btn-ocean"
                          onClick={() => updatePricing(key, apartment.price)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Dostupnost:</span>
                      <div className="flex items-center space-x-2">
                        <Badge variant={apartment.available ? "secondary" : "destructive"}>
                          {apartment.available ? 'Dostupan' : 'Nedostupan'}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleAvailability(key)}
                        >
                          {apartment.available ? 'Onemogući' : 'Omogući'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;