import { Info } from 'lucide-react';

// Aviso visible para pantallas que usan datos simulados (mockData) por falta de backend real
export default function DemoDataNotice() {
  return (
    <div className="mb-4 flex items-start gap-2 bg-amber-50 border border-amber-300 text-amber-900 rounded-2xl px-4 py-3 text-xs font-bold" data-testid="demo-data-notice">
      <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
      <span>Datos de demostración</span>
    </div>
  );
}
