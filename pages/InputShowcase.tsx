
import React, { useState } from 'react';
import { LoanInput } from '../components/design-system/LoanInput';
import { BlueInput } from '../components/design-system/BlueInput';
import { ForestInput } from '../components/design-system/ForestInput';
import { Input } from '../components/ui/input';
import { Search } from 'lucide-react';
import { Button } from '../components/ui/button';

export function InputShowcase() {
  const [values, setValues] = useState<Record<string, string>>({
    // Pre-populate some fields to show filled state
    withValue: 'HDFC Bank Ltd.',
    filledBasic: 'Example Text',
    filledBlue: 'Example Blue Input',
    filledForest: 'Example Forest Input',
  });

  const handleChange = (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues(prev => ({ ...prev, [name]: e.target.value }));
  };

  const [showPlaceholders, setShowPlaceholders] = useState(false);
  const togglePlaceholders = () => {
    setShowPlaceholders(!showPlaceholders);
  };

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between">
        <h1 className="mb-6">Input Field Components</h1>
        <div className="mb-6">
          <Button onClick={togglePlaceholders}>
            {showPlaceholders ? "Hide Placeholders" : "Show Placeholders"} (Current: {showPlaceholders ? "Shown" : "Hidden"})
          </Button>
        </div>
      </div>
      
      <div className="bg-blue-50 p-4 rounded-md mb-6">
        <h3 className="mb-2">Placeholder Behavior</h3>
        <p>According to requirements, placeholders are only visible when the field has a value or is focused.</p>
        <p>Use the toggle button to forcefully show/hide placeholders for demonstration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
        <section className="space-y-6">
          <div>
            <h2 className="mb-4">Basic Inputs</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Empty Input (No Placeholder Visible Until Focused)</p>
                <Input 
                  placeholder={showPlaceholders ? "Enter text here..." : "Enter text here..."}
                  onChange={handleChange('basic')}
                  value={values.basic || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Filled Input (Placeholder Visible)</p>
                <Input 
                  placeholder="Enter text here..." 
                  value={values.filledBasic}
                  onChange={handleChange('filledBasic')}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Input with Clear Button</p>
                <Input 
                  placeholder="Enter text here..." 
                  clearable
                  onChange={handleChange('clearable')}
                  value={values.clearable || ''}
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-4">Blue Inputs</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Empty Blue Input (No Placeholder Visible Until Focused)</p>
                <BlueInput 
                  label="Institution Name" 
                  placeholder={showPlaceholders ? "Enter" : "Enter"}
                  onChange={handleChange('blue')}
                  value={values.blue || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Filled Blue Input (Placeholder Visible)</p>
                <BlueInput 
                  label="Institution Name" 
                  placeholder="Enter" 
                  value={values.filledBlue}
                  onChange={handleChange('filledBlue')}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Blue Input with Clear Button</p>
                <BlueInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  clearable
                  onChange={handleChange('blueClearable')}
                  value={values.blueClearable || ''}
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-4">Forest Inputs</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Empty Forest Input (No Placeholder Visible Until Focused)</p>
                <ForestInput 
                  label="Institution Name" 
                  placeholder={showPlaceholders ? "Enter" : "Enter"} 
                  onChange={handleChange('forest')}
                  value={values.forest || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Filled Forest Input (Placeholder Visible)</p>
                <ForestInput 
                  label="Institution Name" 
                  placeholder="Enter" 
                  value={values.filledForest}
                  onChange={handleChange('filledForest')}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Forest Input with Error</p>
                <ForestInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  error="This field has an error"
                  onChange={handleChange('forestError')}
                  value={values.forestError || ''}
                />
              </div>
            </div>
          </div>
        </section>
        
        <section className="space-y-6">
          <div>
            <h2 className="mb-4">Loan Input Variations</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Default (Empty, No Placeholder Visible Until Focused)</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder={showPlaceholders ? "Enter" : "Enter"}
                  onChange={handleChange('default')}
                  value={values.default || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Value (Placeholder Visible)</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  onChange={handleChange('withValue')}
                  value={values.withValue}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Required Input</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter" 
                  required 
                  onChange={handleChange('required')}
                  value={values.required || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Clear Button</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  clearable
                  value="Clear me"
                  onChange={handleChange('loanClearable')}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Error</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  error="Error Message will be here"
                  onChange={handleChange('error')}
                  value={values.error || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Character Count</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  maxLength={40}
                  showCount
                  onChange={handleChange('charCount')}
                  value={values.charCount || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Disabled Input</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  disabled
                  value="Disabled Value"
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Search Icon</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  searchable
                  onChange={handleChange('search')}
                  value={values.search || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Dropdown Indicator</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  dropdown
                  onChange={handleChange('dropdown')}
                  value={values.dropdown || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Verify Button</p>
                <LoanInput 
                  label="Institution Name" 
                  placeholder="Enter"
                  verify
                  onChange={handleChange('verify')}
                  value={values.verify || ''}
                />
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">With Yes/No Buttons</p>
                <LoanInput 
                  label="Institution Name"
                  yesNo
                  onChange={handleChange('yesNo')}
                  value={values.yesNo || ''}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
      
      <div className="mt-8">
        <div className="mb-4">
          <Button onClick={() => console.log(values)}>Log Current Values</Button>
        </div>
        <div className="bg-gray-100 p-4 rounded-md">
          <h3 className="mb-2">Placeholder Behavior Implementation Details</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>When field is empty and <strong>not focused</strong>: Placeholder is hidden</li>
            <li>When field is empty and <strong>focused</strong>: Placeholder becomes visible</li>
            <li>When field has value: Placeholder is always visible</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
