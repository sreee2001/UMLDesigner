interface TutorialGuideProps {
  run: boolean;
  onClose: () => void;
}

export const TutorialGuide = ({ run, onClose }: TutorialGuideProps) => {
  if (!run) {
    return null;
  }

  return (
    <div className="tutorial-overlay" role="dialog" aria-modal="true">
      <div className="tutorial-card">
        <h3>Welcome to UML Designer</h3>
        <ol>
          <li>Use the top toolbar to create a new UML or workflow diagram.</li>
          <li>Use the left panel to switch or delete diagrams.</li>
          <li>Drag and connect nodes on the canvas to model your system.</li>
          <li>Export JSON or PNG from the toolbar when finished.</li>
        </ol>
        <button type="button" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
};
