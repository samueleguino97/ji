import React from 'react';
import { motion } from 'framer-motion';

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

const TableSkeleton: React.FC<TableSkeletonProps> = ({ rows = 5, columns = 7 }) => {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="border-b bg-gray-50 px-4 py-3">
        <div className="flex space-x-4">
          {Array.from({ length: columns }).map((_, i) => (
            <div key={`header-${i}`} className="flex-1">
              <div className="h-4 bg-gray-200 rounded animate-pulse" style={{ width: `${Math.random() * 30 + 70}%` }} />
            </div>
          ))}
        </div>
      </div>
      
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <motion.div
          key={`row-${rowIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: rowIndex * 0.05 }}
          className="border-b px-4 py-3 hover:bg-gray-50"
        >
          <div className="flex space-x-4">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div key={`col-${colIndex}`} className="flex-1">
                <div 
                  className="h-4 bg-gray-200 rounded animate-pulse" 
                  style={{ 
                    width: `${Math.random() * 40 + 60}%`,
                    animationDelay: `${(rowIndex + colIndex) * 0.1}s`
                  }} 
                />
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TableSkeleton;