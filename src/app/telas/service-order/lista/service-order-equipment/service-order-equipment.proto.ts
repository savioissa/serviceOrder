import { ajustar } from '../../../../prototipador/teste/ajustar';
import { OperationStatus } from '../../service-order.model';
import { equipmentTypes, equipments } from '../../service-order.mock';
import { ServiceOrderEquipmentComponent } from './service-order-equipment.component';

const ativo = (operationStatus: OperationStatus) => ({
  equipment: { ...equipments[0], operationStatus },
  equipmentType: equipmentTypes.find((t) => t.id === equipments[0].equipmentTypeId) ?? null,
});

/** Uma variação por status de operação do ativo. */
export default ajustar(ServiceOrderEquipmentComponent, {
  variacoes: {
    'Em operação': ativo('in-operation'),
    'Em operação com evento': ativo('in-operation-with-event'),
    'Parada não programada': ativo('unscheduled-downtime'),
    'Parada programada': ativo('scheduled-downtime'),
    'Fora de operação': ativo('out-of-operation'),
  },
  limites: { 'equipment.description': { max: 60 }, 'equipment.name': { max: 60 } },
});
