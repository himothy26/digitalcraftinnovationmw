// Core TypeScript-style interfaces for the documentation system
// Using JSDoc for type definitions in JavaScript

/**
 * @typedef {Object} ComponentDefinition
 * @property {string} id - Unique identifier for the component
 * @property {string} name - Component name
 * @property {'functional'|'class'|'context'|'hook'} type - Component type
 * @property {string} filePath - Path to the component file
 * @property {string} description - Component description
 * @property {PropDefinition[]} props - Component props
 * @property {MethodDefinition[]} methods - Component methods
 * @property {string[]} dependencies - List of dependency IDs
 * @property {string[]} usedBy - List of components that use this component
 * @property {CodeExample[]} examples - Usage examples
 */

/**
 * @typedef {Object} PropDefinition
 * @property {string} name - Prop name
 * @property {string} type - Prop type
 * @property {boolean} required - Whether prop is required
 * @property {*} defaultValue - Default value if any
 * @property {string} description - Prop description
 */

/**
 * @typedef {Object} MethodDefinition
 * @property {string} name - Method name
 * @property {ParameterDefinition[]} parameters - Method parameters
 * @property {string} returnType - Return type
 * @property {string} description - Method description
 */

/**
 * @typedef {Object} FunctionDefinition
 * @property {string} id - Unique identifier
 * @property {string} name - Function name
 * @property {string} filePath - Path to file containing function
 * @property {string} signature - Function signature
 * @property {ParameterDefinition[]} parameters - Function parameters
 * @property {string} returnType - Return type
 * @property {string} description - Function description
 * @property {CallSite[]} callsites - Where this function is called
 * @property {string[]} calledBy - Functions that call this function
 * @property {SideEffect[]} sideEffects - Side effects of the function
 */

/**
 * @typedef {Object} ParameterDefinition
 * @property {string} name - Parameter name
 * @property {string} type - Parameter type
 * @property {boolean} optional - Whether parameter is optional
 * @property {*} defaultValue - Default value if any
 * @property {string} description - Parameter description
 */

/**
 * @typedef {Object} CodeAnalysisResult
 * @property {ComponentDefinition[]} components - Analyzed components
 * @property {FunctionDefinition[]} functions - Analyzed functions
 * @property {ContextDefinition[]} contexts - React contexts
 * @property {DependencyGraph} dependencies - Dependency relationships
 * @property {APIEndpoint[]} apiEndpoints - API endpoints (for future use)
 */

/**
 * @typedef {Object} DependencyGraph
 * @property {DependencyNode[]} nodes - Graph nodes
 * @property {DependencyEdge[]} edges - Graph edges
 */

/**
 * @typedef {Object} DependencyNode
 * @property {string} id - Node identifier
 * @property {string} name - Node name
 * @property {'component'|'function'|'context'|'utility'} type - Node type
 * @property {string} filePath - File path
 */

/**
 * @typedef {Object} DependencyEdge
 * @property {string} id - Edge identifier
 * @property {string} source - Source node ID
 * @property {string} target - Target node ID
 * @property {'imports'|'calls'|'renders'|'consumes'|'provides'} type - Relationship type
 */

/**
 * @typedef {Object} VisualizationConfig
 * @property {'component-tree'|'data-flow'|'api-endpoints'|'function-calls'} diagramType - Type of diagram
 * @property {FilterOptions} filterOptions - Filtering options
 * @property {LayoutOptions} layoutOptions - Layout configuration
 * @property {InteractionOptions} interactionOptions - Interaction settings
 */

/**
 * @typedef {Object} DiagramData
 * @property {DiagramNode[]} nodes - Diagram nodes
 * @property {DiagramEdge[]} edges - Diagram edges
 * @property {DiagramMetadata} metadata - Diagram metadata
 */

/**
 * @typedef {Object} DiagramNode
 * @property {string} id - Node identifier
 * @property {string} label - Node label
 * @property {'component'|'function'|'api'|'database'|'cache'} type - Node type
 * @property {{x: number, y: number}} position - Node position
 * @property {{width: number, height: number}} size - Node size
 * @property {NodeStyle} style - Node styling
 * @property {Object} metadata - Additional node data
 */

/**
 * @typedef {Object} DiagramEdge
 * @property {string} id - Edge identifier
 * @property {string} source - Source node ID
 * @property {string} target - Target node ID
 * @property {'dependency'|'data-flow'|'api-call'|'renders'} type - Edge type
 * @property {EdgeStyle} style - Edge styling
 * @property {string} [label] - Optional edge label
 */

// Export types for use in other modules
export const COMPONENT_TYPES = {
  FUNCTIONAL: 'functional',
  CLASS: 'class',
  CONTEXT: 'context',
  HOOK: 'hook'
}

export const DIAGRAM_TYPES = {
  COMPONENT_TREE: 'component-tree',
  DATA_FLOW: 'data-flow',
  API_ENDPOINTS: 'api-endpoints',
  FUNCTION_CALLS: 'function-calls'
}

export const RELATIONSHIP_TYPES = {
  IMPORTS: 'imports',
  CALLS: 'calls',
  RENDERS: 'renders',
  CONSUMES: 'consumes',
  PROVIDES: 'provides'
}