import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, User, Lock, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userForm, setUserForm] = useState({ email: '', password: '' });
  const [adminForm, setAdminForm] = useState({ username: '', password: '' });

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate user login
    if (userForm.email && userForm.password) {
      toast({
        title: "Uspješna prijava!",
        description: "Dobrodošli nazad.",
      });
      navigate('/');
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate admin login
    if (adminForm.username === 'admin' && adminForm.password === 'admin123') {
      toast({
        title: "Admin pristup odobren!",
        description: "Preusmjeravamo vas na admin panel.",
      });
      navigate('/admin');
    } else {
      toast({
        title: "Neispravni podaci",
        description: "Molimo provjerite korisničko ime i lozinku.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 gradient-ocean rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gradient">Prijava</h1>
          <p className="text-muted-foreground mt-2">Prijavite se u vaš račun</p>
        </div>

        <Tabs defaultValue="user" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="user" className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Korisnik</span>
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center space-x-2">
              <UserCheck className="w-4 h-4" />
              <span>Administrator</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="user">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Korisnička prijava</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUserLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="user-email">Email adresa</Label>
                    <Input
                      id="user-email"
                      type="email"
                      placeholder="vas.email@example.com"
                      value={userForm.email}
                      onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="user-password">Lozinka</Label>
                    <Input
                      id="user-password"
                      type="password"
                      placeholder="••••••••"
                      value={userForm.password}
                      onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <Link to="#" className="text-primary hover:underline">
                      Zaboravili ste lozinku?
                    </Link>
                    <Link to="#" className="text-primary hover:underline">
                      Nemate račun?
                    </Link>
                  </div>

                  <Button type="submit" className="w-full btn-ocean">
                    <LogIn className="w-4 h-4 mr-2" />
                    Prijavite se
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admin">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Admin prijava</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="admin-username">Korisničko ime</Label>
                    <Input
                      id="admin-username"
                      type="text"
                      placeholder="admin"
                      value={adminForm.username}
                      onChange={(e) => setAdminForm({ ...adminForm, username: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="admin-password">Lozinka</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="••••••••"
                      value={adminForm.password}
                      onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                      required
                    />
                  </div>

                  <div className="bg-muted/50 p-3 rounded-lg text-sm text-muted-foreground">
                    <p><strong>Demo podaci:</strong></p>
                    <p>Korisničko ime: admin</p>
                    <p>Lozinka: admin123</p>
                  </div>

                  <Button type="submit" className="w-full btn-ocean">
                    <Lock className="w-4 h-4 mr-2" />
                    Admin pristup
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary">
            ← Povratak na početnu stranicu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;