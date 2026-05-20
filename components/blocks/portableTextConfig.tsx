import CalloutBox from './CalloutBox'
import ChecklistBlock from './ChecklistBlock'
import NdFamilyBoxGroup from './NdFamilyBoxGroup'
import ClassificationCards from './ClassificationCards'
// ... all other block imports

export const portableTextComponents = {
  types: {
    calloutBox:          ({ value }: any) => <CalloutBox {...value} />,
    checklistBlock:      ({ value }: any) => <ChecklistBlock {...value} />,
    ndFamilyBoxGroup:    ({ value }: any) => <NdFamilyBoxGroup {...value} />,
    classificationCards: ({ value }: any) => <ClassificationCards {...value} />,
    // ... all others
  },
  marks: {
    link: ({ children, value }: any) => (
      <a href={value.href} target="_blank" rel="noopener noreferrer">{children}</a>
    ),
  },
}