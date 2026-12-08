import { registerSimulation } from '../../core/registry';
import { CURRICULUM, SIMULATION_ID } from './content';
import { TitrationLab } from './TitrationLab';

registerSimulation({
  id: SIMULATION_ID,
  title: 'Dosage acide fort – base forte',
  subtitle: 'Doser une solution d’acide chlorhydrique par la soude',
  icon: 'flask-outline',
  estimatedMinutes: 15,
  renderer: 'svg-2d',
  curriculum: CURRICULUM,
  modes: ['demo', 'guided', 'practice'],
  Component: TitrationLab,
});

export { SIMULATION_ID as TITRATION_SIMULATION_ID };
