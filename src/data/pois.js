import { monuments } from './monuments';

const markerTypes = ['green', 'red'];

export function createRandomPois(count = 18) {
  return Array.from({ length: count }, (_, index) => {
    const monument = monuments[index % monuments.length];
    const type = markerTypes[Math.floor(Math.random() * markerTypes.length)];

    return {
      id: `pic-${index + 1}`,
      type,
      x: Math.round(8 + Math.random() * 84),
      y: Math.round(10 + Math.random() * 78),
      title: `${type === 'green' ? 'PIC documenté' : 'PIC à vérifier'} #${index + 1}`,
      text:
        type === 'green'
          ? `Point culturel associé à ${monument.name}.`
          : `Signalement terrain proche de ${monument.city}.`,
      image: monument.image,
    };
  });
}
