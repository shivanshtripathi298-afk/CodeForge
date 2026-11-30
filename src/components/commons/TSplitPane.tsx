import SplitPane from "react-split-pane";
import type { TSplitPaneProps } from "../../types/tSplitPanelType";


const TSplitPane: React.FC<TSplitPaneProps> = (props) => {
  return <SplitPane {...props}>{props.children}</SplitPane>;
};

export default TSplitPane;
