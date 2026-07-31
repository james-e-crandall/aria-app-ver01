var builder = DistributedApplication.CreateBuilder(args);

var ariawebsite = builder.AddJavaScriptApp("aria-website", "../aria-website", runScriptName: "start")
    .WithNpm(installCommand: "ci")
    .WithHttpEndpoint(env: "PORT")
    .WithExternalHttpEndpoints()
    .PublishAsDockerFile();

builder.Build().Run();
