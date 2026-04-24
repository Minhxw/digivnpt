
import React from 'react';

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
