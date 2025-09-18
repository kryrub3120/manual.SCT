import { Card } from '../components/Card';
import { LAYOUT_STYLES } from '../styles/style-guide';

export const SubskrypcjeIPlatnosci = () => {
  return (
    <div className={LAYOUT_STYLES.container}>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-primary mb-4">
            Subskrypcje i Płatności
          </h1>
          <p className="text-lg text-dark-secondary">
            Informacje o planach subskrypcyjnych i metodach płatności.
          </p>
        </div>

        <div className="space-y-6">
          <Card title="Plany subskrypcyjne">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-dark-tertiary rounded-lg p-4 text-center border border-accent">
                <h4 className="font-semibold text-accent mb-2">Podstawowy</h4>
                <p className="text-2xl font-bold text-dark-primary mb-2">49 zł/msc</p>
                <p className="text-sm text-dark-secondary">Dla małych drużyn</p>
              </div>
              <div className="bg-accent rounded-lg p-4 text-center">
                <h4 className="font-semibold text-white mb-2">Profesjonalny</h4>
                <p className="text-2xl font-bold text-white mb-2">149 zł/msc</p>
                <p className="text-sm text-white">Dla klubów sportowych</p>
              </div>
              <div className="bg-dark-tertiary rounded-lg p-4 text-center">
                <h4 className="font-semibold text-dark-primary mb-2">Enterprise</h4>
                <p className="text-2xl font-bold text-dark-primary mb-2">Wycena indywidualna</p>
                <p className="text-sm text-dark-secondary">Dla dużych instytucji</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
