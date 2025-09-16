import { ReactNode, createContext, useContext, useReducer } from 'react';
import { z } from 'zod';

// CV Data Schema
const CVDataSchema = z.object({
  personalInfo: z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    location: z.string(),
    summary: z.string().optional(),
  }),
  experience: z.array(z.object({
    id: z.string(),
    title: z.string(),
    company: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    description: z.string(),
    skills: z.array(z.string()),
  })),
  education: z.array(z.object({
    id: z.string(),
    degree: z.string(),
    institution: z.string(),
    graduationDate: z.string(),
    gpa: z.string().optional(),
  })),
  skills: z.array(z.string()),
  languages: z.array(z.object({
    language: z.string(),
    proficiency: z.enum(['beginner', 'intermediate', 'advanced', 'native']),
  })),
});

export type CVData = z.infer<typeof CVDataSchema>;

// CV Builder State Management
interface CVBuilderState {
  data: CVData;
  selectedTemplate: string;
  isLoading: boolean;
  errors: Record<string, string>;
}

type CVBuilderAction =
  | { type: 'UPDATE_PERSONAL_INFO'; payload: Partial<CVData['personalInfo']> }
  | { type: 'ADD_EXPERIENCE'; payload: CVData['experience'][0] }
  | { type: 'UPDATE_EXPERIENCE'; payload: { id: string; data: Partial<CVData['experience'][0]> } }
  | { type: 'REMOVE_EXPERIENCE'; payload: string }
  | { type: 'ADD_EDUCATION'; payload: CVData['education'][0] }
  | { type: 'UPDATE_EDUCATION'; payload: { id: string; data: Partial<CVData['education'][0]> } }
  | { type: 'REMOVE_EDUCATION'; payload: string }
  | { type: 'UPDATE_SKILLS'; payload: string[] }
  | { type: 'UPDATE_LANGUAGES'; payload: CVData['languages'] }
  | { type: 'SELECT_TEMPLATE'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: { field: string; message: string } }
  | { type: 'CLEAR_ERROR'; payload: string }
  | { type: 'LOAD_DATA'; payload: CVData };

const initialState: CVBuilderState = {
  data: {
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
    },
    experience: [],
    education: [],
    skills: [],
    languages: [],
  },
  selectedTemplate: 'modern',
  isLoading: false,
  errors: {},
};

function cvBuilderReducer(state: CVBuilderState, action: CVBuilderAction): CVBuilderState {
  switch (action.type) {
    case 'UPDATE_PERSONAL_INFO':
      return {
        ...state,
        data: {
          ...state.data,
          personalInfo: { ...state.data.personalInfo, ...action.payload },
        },
      };
    
    case 'ADD_EXPERIENCE':
      return {
        ...state,
        data: {
          ...state.data,
          experience: [...state.data.experience, action.payload],
        },
      };
    
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        data: {
          ...state.data,
          experience: state.data.experience.map(exp =>
            exp.id === action.payload.id
              ? { ...exp, ...action.payload.data }
              : exp
          ),
        },
      };
    
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        data: {
          ...state.data,
          experience: state.data.experience.filter(exp => exp.id !== action.payload),
        },
      };
    
    case 'SELECT_TEMPLATE':
      return { ...state, selectedTemplate: action.payload };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'LOAD_DATA':
      return { ...state, data: action.payload };
    
    default:
      return state;
  }
}

// Context for CV Builder
const CVBuilderContext = createContext<{
  state: CVBuilderState;
  dispatch: React.Dispatch<CVBuilderAction>;
  generatePDF: () => Promise<void>;
  saveData: () => Promise<void>;
  loadData: () => Promise<void>;
} | null>(null);

export function CVBuilderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cvBuilderReducer, initialState);

  const generatePDF = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await fetch('/api/cv/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: state.data,
          template: state.selectedTemplate,
        }),
      });
      
      if (!response.ok) throw new Error('Failed to generate PDF');
      
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cv-${state.data.personalInfo.name.replace(/\s+/g, '-').toLowerCase()}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('PDF generation failed:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const saveData = async () => {
    try {
      await fetch('/api/cv/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.data),
      });
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  };

  const loadData = async () => {
    try {
      const response = await fetch('/api/cv/load');
      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'LOAD_DATA', payload: data });
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  return (
    <CVBuilderContext.Provider
      value={{ state, dispatch, generatePDF, saveData, loadData }}
    >
      {children}
    </CVBuilderContext.Provider>
  );
}

export function useCVBuilder() {
  const context = useContext(CVBuilderContext);
  if (!context) {
    throw new Error('useCVBuilder must be used within a CVBuilderProvider');
  }
  return context;
}