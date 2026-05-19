// Configuration for the API Documentation System

export const DOCUMENTATION_CONFIG = {
  // Analysis configuration
  analysis: {
    // File patterns to include in analysis
    includePatterns: [
      'src/**/*.jsx',
      'src/**/*.js',
      'src/**/*.tsx',
      'src/**/*.ts'
    ],
    
    // File patterns to exclude from analysis
    excludePatterns: [
      'node_modules/**',
      'dist/**',
      'build/**',
      '**/*.test.js',
      '**/*.test.jsx',
      '**/*.spec.js',
      '**/*.spec.jsx'
    ],
    
    // Maximum file size to analyze (in bytes)
    maxFileSize: 1024 * 1024, // 1MB
    
    // Enable/disable specific analyzers
    enabledAnalyzers: {
      components: true,
      functions: true,
      contexts: true,
      dependencies: true,
      hooks: true
    }
  },
  
  // Visualization configuration
  visualization: {
    // Default diagram type
    defaultDiagramType: 'component-tree',
    
    // Maximum nodes to display before pagination
    maxNodesPerDiagram: 100,
    
    // Default layout options
    defaultLayout: {
      algorithm: 'hierarchical',
      direction: 'top-bottom',
      spacing: {
        node: 50,
        level: 100
      }
    },
    
    // Color scheme for different node types
    nodeColors: {
      component: '#3B82F6',
      function: '#10B981',
      context: '#F59E0B',
      hook: '#8B5CF6',
      utility: '#6B7280'
    },
    
    // Edge styling
    edgeStyles: {
      imports: { color: '#6B7280', style: 'solid' },
      calls: { color: '#10B981', style: 'dashed' },
      renders: { color: '#3B82F6', style: 'solid' },
      consumes: { color: '#F59E0B', style: 'dotted' },
      provides: { color: '#F59E0B', style: 'solid' }
    }
  },
  
  // UI configuration
  ui: {
    // Theme settings
    theme: {
      primary: '#3B82F6',
      secondary: '#10B981',
      background: '#F8FAFC',
      surface: '#FFFFFF',
      text: '#1F2937',
      textSecondary: '#6B7280'
    },
    
    // Layout settings
    layout: {
      sidebarWidth: 300,
      detailPanelWidth: 400,
      headerHeight: 60
    },
    
    // Animation settings
    animations: {
      enabled: true,
      duration: 300,
      easing: 'ease-in-out'
    }
  },
  
  // Export configuration
  export: {
    // Supported export formats
    supportedFormats: ['png', 'svg', 'pdf', 'json', 'html'],
    
    // Default export settings
    defaultSettings: {
      format: 'png',
      quality: 0.9,
      width: 1920,
      height: 1080,
      includeMetadata: true
    }
  },
  
  // Performance configuration
  performance: {
    // Enable performance monitoring
    monitoring: true,
    
    // Debounce delay for search (ms)
    searchDebounce: 300,
    
    // Virtual scrolling threshold
    virtualScrollThreshold: 50,
    
    // Cache settings
    cache: {
      enabled: true,
      maxSize: 100, // Maximum cached items
      ttl: 300000 // 5 minutes in milliseconds
    }
  },
  
  // Future integration settings
  integration: {
    // Django backend settings (for future use)
    django: {
      apiBaseUrl: '/api/v1',
      endpoints: {
        schema: '/schema/',
        docs: '/docs/',
        models: '/models/'
      }
    },
    
    // Flutter mobile settings (for future use)
    flutter: {
      projectPath: '../mobile',
      includePatterns: ['lib/**/*.dart'],
      excludePatterns: ['**/*.g.dart', '**/*.freezed.dart']
    },
    
    // Redis cache settings (for future use)
    redis: {
      keyPatterns: ['auth:*', 'cache:*', 'session:*'],
      ttlAnalysis: true
    },
    
    // PostgreSQL settings (for future use)
    postgresql: {
      schemaAnalysis: true,
      relationshipMapping: true
    }
  }
}

export default DOCUMENTATION_CONFIG