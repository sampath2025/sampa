@description('The name of the environment. e.g. "dev", "test", "prod"')
param environmentType string = 'dev'

@description('The unique suffix for resource names to ensure global uniqueness.')
param resourceNameSuffix string = uniqueString(resourceGroup().id)

@description('Location for all resources.')
param location string = resourceGroup().location

var appServicePlanName = 'plan-webapi-${environmentType}-${resourceNameSuffix}'
var webAppName = 'app-webapi-${environmentType}-${resourceNameSuffix}'
var sku = environmentType == 'prod' ? 'S1' : 'F1'

resource appServicePlan 'Microsoft.Web/serverfarms@2022-03-01' = {
  name: appServicePlanName
  location: location
  sku: {
    name: sku
    tier: environmentType == 'prod' ? 'Standard' : 'Free'
  }
}

resource webApp 'Microsoft.Web/sites@2022-03-01' = {
  name: webAppName
  location: location
  properties: {
    serverFarmId: appServicePlan.id
    httpsOnly: true
    siteConfig: {
      netFrameworkVersion: 'v4.0' // Maps to .NET Framework 4.8
      minTlsVersion: '1.2'
    }
  }
}

output webAppName string = webApp.name
output webAppHostName string = webApp.properties.defaultHostName
