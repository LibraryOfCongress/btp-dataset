function plotlyMobile() {
  const isMobile = () => {
    if (navigator.userAgentData) {
      return navigator.userAgentData.mobile;
    }
    // Fallback for Safari/Firefox
    return /Mobi|Android/i.test(navigator.userAgent);
  };

  // Make charts non-interactive on mobile, to prevent interference with scrolling
  if (isMobile()) {
    const graphs = document.querySelectorAll("div.plotly-graph-div");
    graphs.forEach((graph) => {
      Plotly.relayout(graph.id, {
        dragmode: false,
        "xaxis.fixedrange": true,
        "yaxis.fixedrange": true,
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", (event) => {
  plotlyMobile();
});
