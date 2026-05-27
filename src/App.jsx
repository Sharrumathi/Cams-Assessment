import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'
import './App.css'
import samplePdf from './assets/sample-form.pdf';

function App() {

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="grid grid-cols-2 gap-6 h-[90vh]">
        <LeftPanel pdfUrl={samplePdf} />
        <RightPanel />
      </div>
    </div>
  )
}

export default App
