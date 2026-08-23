import { useResume } from '../../../hooks/useResume';
import { Plus, Trash2 } from 'lucide-react';

const inputClass = 'w-full bg-transparent border border-white/[0.1] rounded-lg px-4 py-3 text-[14px] text-primary placeholder:text-muted/50 focus:outline-none focus:border-white/[0.25] transition-colors';
const labelClass = 'text-secondary text-[13px] mb-1.5 block';

export default function CustomSectionEditor({ sectionId }: { sectionId: string }) {
  const { resume, dispatch } = useResume();

  const section = resume.customSections.find((s) => s.id === sectionId);
  if (!section) return <p className="text-muted">Section not found</p>;

  const updateTitle = (title: string) => {
    dispatch({ type: 'UPDATE_CUSTOM_SECTION', payload: { id: sectionId, data: { title } } });
    // Also update in sectionOrder
    dispatch({
      type: 'UPDATE_SECTION_ORDER',
      payload: resume.sectionOrder.map((s) => s.id === sectionId ? { ...s, label: title } : s),
    });
  };

  const addItem = () => {
    const newItem = { id: `item-${Date.now()}`, title: '', subtitle: '', date: '', description: '' };
    dispatch({
      type: 'UPDATE_CUSTOM_SECTION',
      payload: { id: sectionId, data: { items: [...section.items, newItem] } },
    });
  };

  const updateItem = (itemId: string, field: string, value: string) => {
    dispatch({
      type: 'UPDATE_CUSTOM_SECTION',
      payload: {
        id: sectionId,
        data: { items: section.items.map((item) => item.id === itemId ? { ...item, [field]: value } : item) },
      },
    });
  };

  const deleteItem = (itemId: string) => {
    dispatch({
      type: 'UPDATE_CUSTOM_SECTION',
      payload: { id: sectionId, data: { items: section.items.filter((item) => item.id !== itemId) } },
    });
  };

  const deleteSection = () => {
    dispatch({ type: 'DELETE_CUSTOM_SECTION', payload: sectionId });
    dispatch({
      type: 'UPDATE_SECTION_ORDER',
      payload: resume.sectionOrder.filter((s) => s.id !== sectionId),
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex-1">
          <label className={labelClass}>Section Title</label>
          <input type="text" className={inputClass} value={section.title} onChange={(e) => updateTitle(e.target.value)} placeholder="Section name" />
        </div>
        <button onClick={deleteSection} className="p-2 text-muted hover:text-red-400 transition-colors ml-4 mt-5" title="Delete section">
          <Trash2 size={16} />
        </button>
      </div>

      <div className="space-y-4">
        {section.items.map((item) => (
          <div key={item.id} className="border border-white/[0.08] rounded-xl p-5 space-y-4">
            <div className="flex justify-between">
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className={labelClass}>Title</label><input type="text" className={inputClass} placeholder="Item title" value={item.title} onChange={(e) => updateItem(item.id, 'title', e.target.value)} /></div>
                <div><label className={labelClass}>Subtitle</label><input type="text" className={inputClass} placeholder="Subtitle" value={item.subtitle} onChange={(e) => updateItem(item.id, 'subtitle', e.target.value)} /></div>
              </div>
              <button onClick={() => deleteItem(item.id)} className="p-1.5 text-muted hover:text-red-400 ml-2 mt-5"><Trash2 size={13} /></button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className={labelClass}>Date</label><input type="text" className={inputClass} placeholder="Date" value={item.date} onChange={(e) => updateItem(item.id, 'date', e.target.value)} /></div>
              <div><label className={labelClass}>Description</label><input type="text" className={inputClass} placeholder="Description" value={item.description} onChange={(e) => updateItem(item.id, 'description', e.target.value)} /></div>
            </div>
          </div>
        ))}
      </div>
      <button onClick={addItem} className="flex items-center gap-2 w-full mt-4 py-3 px-4 rounded-xl border border-dashed border-white/[0.1] text-muted text-[13px] hover:text-primary hover:border-white/[0.2] transition-all">
        <Plus size={14} /> Add item
      </button>
    </div>
  );
}
