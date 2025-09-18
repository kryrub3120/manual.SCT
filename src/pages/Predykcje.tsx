import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const Predykcje = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Predykcje (AI)
          </h1>
          <p className="text-lg text-dark-secondary">
            Sztuczna inteligencja do przewidywania rozwoju i potencjału zawodników.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Algorytmy predykcyjne">
            <p className="text-dark-secondary mb-4">
              Zaawansowane modele AI analizujące dane historyczne i przewidujące przyszły rozwój.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-dark-tertiary rounded-lg p-4 text-center">
                <h4 className="font-semibold text-accent mb-2">Rozwój fizyczny</h4>
                <p className="text-sm text-dark-secondary">Przewidywanie tempa wzrostu</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4 text-center">
                <h4 className="font-semibold text-accent mb-2">Potencjał sportowy</h4>
                <p className="text-sm text-dark-secondary">Ocena talentu i predyspozycji</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4 text-center">
                <h4 className="font-semibold text-accent mb-2">Ryzyko kontuzji</h4>
                <p className="text-sm text-dark-secondary">Identyfikacja czynników ryzyka</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
