// Constants for the API Documentation System

// File extensions to analyze
export const SUPPORTED_EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx']

// React-specific patterns
export const REACT_PATTERNS = {
  COMPONENT_DECLARATION: /^(function|const|class)\s+([A-Z][a-zA-Z0-9]*)/,
  HOOK_USAGE: /use[A-Z][a-zA-Z0-9]*/g,
  CONTEXT_PROVIDER: /\.Provider$/,
  CONTEXT_CONSUMER: /\.Consumer$|useContext\(/,
  PROP_TYPES: /\.propTypes\s*=/,
  DEFAULT_PROPS: /\.defaultProps\s*=/
}

// Analysis result types
export const ANALYSIS_TYPES = {
  COMPONENT: 'component',
  FUNCTION: 'function',
  CONTEXT: 'context',
  HOOK: 'hook',
  UTILITY: 'utility',
  CONSTANT: 'constant'
}

// Diagram layout algorithms
export const LAYOUT_ALGORITHMS = {
  HIERARCHICAL: 'hierarchical',
  FORCE_DIRECTED: 'force-directed',
  CIRCULAR: 'circular',
  GRID: 'grid'
}

// Search filters
export const SEARCH_FILTERS = {
  ALL: 'all',
  COMPONENTS: 'components',
  FUNCTIONS: 'functions',
  CONTEXTS: 'contexts',
  HOOKS: 'hooks'
}

// Export formats
export const EXPORT_FORMATS = {
  PNG: 'png',
  SVG: 'svg',
  PDF: 'pdf',
  JSON: 'json',
  HTML: 'html'
}

// Error types
export const ERROR_TYPES = {
  PARSE_ERROR: 'parse_error',
  FILE_NOT_FOUND: 'file_not_found',
  ANALYSIS_ERROR: 'analysis_error',
  VISUALIZATION_ERROR: 'visualization_error',
  EXPORT_ERROR: 'export_error'
}

// Event types for the documentation system
export const EVENT_TYPES = {
  ANALYSIS_START: 'analysis_start',
  ANALYSIS_COMPLETE: 'analysis_complete',
  ANALYSIS_ERROR: 'analysis_error',
  DIAGRAM_RENDER: 'diagram_render',
  DIAGRAM_INTERACTION: 'diagram_interaction',
  SEARCH_QUERY: 'search_query',
  FILTER_CHANGE: 'filter_change',
  EXPORT_START: 'export_start',
  EXPORT_COMPLETE: 'export_complete'
}

// Performance thresholds
export const PERFORMANCE_THRESHOLDS = {
  ANALYSIS_TIME_WARNING: 5000, // 5 seconds
  RENDER_TIME_WARNING: 1000, // 1 second
  SEARCH_TIME_WARNING: 500, // 500ms
  MEMORY_USAGE_WARNING: 100 * 1024 * 1024 // 100MB
}

// Default values
export const DEFAULTS = {
  DIAGRAM_WIDTH: 800,
  DIAGRAM_HEIGHT: 600,
  NODE_SIZE: { width: 120, height: 60 },
  EDGE_THICKNESS: 2,
  ANIMATION_DURATION: 300,
  DEBOUNCE_DELAY: 300,
  CACHE_TTL: 300000, // 5 minutes
  MAX_SEARCH_RESULTS: 100
}