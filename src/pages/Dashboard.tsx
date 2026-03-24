import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  TrendingUp,
  TrendingDown,
  PieChart,
  FileText,
  Lightbulb,
  LogOut,
  KeyRound,
  UserCog,
  DollarSign,
  Target,
} from "lucide-react";
import { toast } from "sonner";

const categoryData = [
  { name: "Alimentación", percentage: 35, color: "hsl(152, 55%, 38%)" },
  { name: "Transporte", percentage: 20, color: "hsl(38, 92%, 55%)" },
  { name: "Entretenimiento", percentage: 15, color: "hsl(210, 80%, 55%)" },
  { name: "Servicios", percentage: 18, color: "hsl(0, 72%, 51%)" },
  { name: "Otros", percentage: 12, color: "hsl(280, 50%, 55%)" },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [userName] = useState("Usuario");

  const handleLogout = () => {
    toast.success("Sesión cerrada");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 flex items-center justify-between shadow-card">
        <span className="text-base font-semibold text-foreground">
          Hola, {userName}!
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu size={22} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="gap-2 cursor-pointer">
              <KeyRound size={16} /> Cambiar contraseña
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 cursor-pointer">
              <UserCog size={16} /> Administrar cuenta
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2 cursor-pointer text-destructive" onClick={handleLogout}>
              <LogOut size={16} /> Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* Content */}
      <main className="max-w-lg mx-auto px-4 py-6 space-y-5">
        {/* Logo */}
        <div className="flex justify-center">
          <Logo size="sm" showText={false} />
        </div>

        {/* Presupuesto mensual */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target size={16} className="text-primary" />
              Presupuesto mensual
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div className="h-full gradient-hero rounded-full transition-all" style={{ width: "62%" }} />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">62% utilizado</p>
          </CardContent>
        </Card>

        {/* Balances financieros */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign size={16} className="text-primary" />
              Balances financieros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-destructive">-$250.000</p>
          </CardContent>
        </Card>

        {/* Transacciones por categorías */}
        <Card className="shadow-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <PieChart size={16} className="text-primary" />
              Transacciones por categorías
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              {/* Simple pie chart representation */}
              <div className="relative w-24 h-24 flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  {categoryData.reduce((acc, cat, i) => {
                    const offset = categoryData.slice(0, i).reduce((s, c) => s + c.percentage, 0);
                    acc.push(
                      <circle
                        key={cat.name}
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke={cat.color}
                        strokeWidth="20"
                        strokeDasharray={`${cat.percentage * 2.51} ${251.2 - cat.percentage * 2.51}`}
                        strokeDashoffset={`${-offset * 2.51}`}
                      />
                    );
                    return acc;
                  }, [] as React.ReactNode[])}
                </svg>
              </div>
              <div className="space-y-1.5 flex-1">
                {categoryData.map((cat) => (
                  <div key={cat.name} className="flex items-center gap-2 text-xs">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                    <span className="text-muted-foreground flex-1">{cat.name}</span>
                    <span className="font-medium text-foreground">{cat.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Registros */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-3">Registros</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="shadow-card cursor-pointer hover:shadow-elevated transition-shadow">
              <CardContent className="flex flex-col items-center gap-2 py-5">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <TrendingUp size={24} className="text-income" />
                </div>
                <span className="text-sm font-medium text-foreground">Ingresos</span>
              </CardContent>
            </Card>
            <Card className="shadow-card cursor-pointer hover:shadow-elevated transition-shadow">
              <CardContent className="flex flex-col items-center gap-2 py-5">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <TrendingDown size={24} className="text-expense" />
                </div>
                <span className="text-sm font-medium text-foreground">Gastos</span>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Reportes & Recomendaciones */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="shadow-card cursor-pointer hover:shadow-elevated transition-shadow">
            <CardContent className="flex flex-col items-center gap-2 py-5">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                <FileText size={24} className="text-info" />
              </div>
              <span className="text-sm font-medium text-foreground">Reportes</span>
            </CardContent>
          </Card>
          <Card className="shadow-card cursor-pointer hover:shadow-elevated transition-shadow">
            <CardContent className="flex flex-col items-center gap-2 py-5">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                <Lightbulb size={24} className="text-warning" />
              </div>
              <span className="text-sm font-medium text-foreground">Recomendaciones</span>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
