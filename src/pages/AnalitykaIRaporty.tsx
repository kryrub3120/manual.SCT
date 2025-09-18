import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const AnalitykaIRaporty = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Analityka i Raporty
          </h1>
          <p className="text-lg text-dark-secondary">
            Kompleksowe analizy danych i generowanie raportów dla trenerów i rodziców.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Dostępne raporty">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Raport indywidualny</h4>
                <p className="text-sm text-dark-secondary">Szczegółowa analiza pojedynczego zawodnika</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Raport drużynowy</h4>
                <p className="text-sm text-dark-secondary">Analiza całej drużyny i porównania</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Raport porównawczy</h4>
                <p className="text-sm text-dark-secondary">Porównania między zawodnikami</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4">
                <h4 className="font-semibold text-dark-primary mb-2">Raport trendów</h4>
                <p className="text-sm text-dark-secondary">Analiza długoterminowych trendów</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
