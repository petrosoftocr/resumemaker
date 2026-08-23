import { useResume } from '../../hooks/useResume';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { GripVertical, Plus } from 'lucide-react';
import type { SectionConfig } from '../../types/resume';

function SortableSection({
  section,
  index,
  isActive,
  isComplete,
  onClick,
}: {
  section: SectionConfig;
  index: number;
  isActive: boolean;
  isComplete: boolean;
  onClick: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 py-2.5 px-3 rounded-lg cursor-pointer transition-all duration-150 group ${
        isActive
          ? 'bg-white/[0.08] text-primary'
          : 'text-secondary hover:text-primary hover:bg-white/[0.04]'
      } ${!section.enabled ? 'opacity-40' : ''}`}
      onClick={onClick}
    >
      <button
        {...attributes}
        {...listeners}
        className="opacity-0 group-hover:opacity-50 hover:!opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
        aria-label="Drag to reorder"
      >
        <GripVertical size={14} />
      </button>
      <span className={`w-2 h-2 rounded-full shrink-0 ${isComplete ? 'bg-primary' : 'bg-white/[0.12]'}`} />
      <span className="text-[13px] flex-1">{section.label}</span>
      <span className="text-muted text-[11px] opacity-0 group-hover:opacity-100 transition-opacity">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  );
}

export default function EditorSidebar() {
  const { resume, editor, setEditor, dispatch } = useResume();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function isComplete(sectionId: string): boolean {
    switch (sectionId) {
      case 'personal':
        return !!(resume.personal.name && resume.personal.email);
      case 'summary':
        return resume.summary.length > 20;
      case 'experience':
        return resume.experience.length > 0;
      case 'education':
        return resume.education.length > 0;
      case 'skills':
        return resume.skills.length > 0;
      case 'projects':
        return resume.projects.length > 0;
      case 'certifications':
        return resume.certifications.length > 0;
      case 'languages':
        return resume.languages.length > 0;
      case 'awards':
        return resume.awards.length > 0;
      default:
        return false;
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = resume.sectionOrder.findIndex((s) => s.id === active.id);
      const newIndex = resume.sectionOrder.findIndex((s) => s.id === over.id);
      const newOrder = [...resume.sectionOrder];
      const [moved] = newOrder.splice(oldIndex, 1);
      newOrder.splice(newIndex, 0, moved);
      dispatch({ type: 'UPDATE_SECTION_ORDER', payload: newOrder });
    }
  }

  const handleAddSection = () => {
    const id = `custom-${Date.now()}`;
    dispatch({
      type: 'ADD_CUSTOM_SECTION',
      payload: { id, title: 'Custom Section', items: [] },
    });
    dispatch({
      type: 'UPDATE_SECTION_ORDER',
      payload: [
        ...resume.sectionOrder,
        { id, label: 'Custom Section', enabled: true, order: resume.sectionOrder.length },
      ],
    });
    setEditor({ activeSection: id });
  };

  return (
    <div className="w-[240px] border-r border-white/[0.08] overflow-y-auto h-full p-4 shrink-0 hidden md:block">
      <div className="text-muted text-[11px] tracking-[0.15em] uppercase mb-4 px-3">Resume</div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={resume.sectionOrder.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-0.5">
            {resume.sectionOrder.map((section, i) => (
              <SortableSection
                key={section.id}
                section={section}
                index={i}
                isActive={editor.activeSection === section.id}
                isComplete={isComplete(section.id)}
                onClick={() => setEditor({ activeSection: section.id })}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        onClick={handleAddSection}
        className="flex items-center gap-2 w-full mt-4 py-2.5 px-3 rounded-lg text-muted text-[13px] hover:text-primary hover:bg-white/[0.04] transition-all"
      >
        <Plus size={14} /> Add section
      </button>
    </div>
  );
}
