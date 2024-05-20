import ImageUploader from "./components/ImageUploader";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <div className="container text-center">
        <header className="App-header py-5">
          <h1 className="mb-4">Face Image Classification</h1>
          <ImageUploader />
        </header>
      </div>
    </div>
  );
}

export default App;
