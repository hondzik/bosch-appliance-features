import { fireEvent } from 'custom-card-helpers';
import { html, LitElement } from 'lit';
import setupCustomLocalize from '../localize';
import type { HomeAssistant, LovelaceCardFeatureConfig } from 'custom-card-helpers';
import type { TemplateResult } from 'lit';

export abstract class BoschBaseEditor<TConfig extends LovelaceCardFeatureConfig = LovelaceCardFeatureConfig> extends LitElement {
  protected abstract config: TConfig;
  protected abstract hass?: HomeAssistant;
  protected abstract feature: string;

  protected renderBoolHaSettingsRow(key: string, defaultVal: boolean): TemplateResult {
    return html`
      <ha-settings-row>
        <div slot="heading" data-for="${key}">${this.localizeEditorKey(key, 'title')}</div>
        <div slot="description" data-for="${key}">${this.localizeEditorKey(key, 'description')}</div>
        <ha-switch id="${key}" name="${key}" @change=${this._onSettingChange} .checked=${this.getBoolConfigVal(key, defaultVal)} />
      </ha-settings-row>
    `;
  }

  protected localizeEditorKey(key: string, part: 'title' | 'description'): string {
    const customLocalize = setupCustomLocalize(this.hass);
    return customLocalize(`dishwasher.${this.feature}.editor.${key}.${part}`);
  }

  protected _onSettingChange(e: Event): void {
    const target = e.target as HTMLInputElement;
    const key = target.id || target.name;
    const value = target.checked ?? target.value;
    this._updateConfig({ ...this.config, [key]: value });
  }

  protected getBoolConfigVal(key: string, defaultValue: boolean): boolean {
    return this.config && key in this.config ? !!(this.config as any)[key] : defaultValue;
  }

  protected _updateConfig(newConfig: any): void {
    this.config = newConfig;
    fireEvent(this, 'config-changed', { config: this.config });
  }
}
